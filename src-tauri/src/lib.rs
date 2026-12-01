use chrono::Utc;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::fs;
use std::path::PathBuf;
use tauri::{AppHandle, Manager};
use uuid::Uuid;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CampaignBrief {
    pub id: Option<String>,
    pub tracking_id: Option<String>,
    pub submitted_at: Option<String>,
    pub status: Option<String>,
    pub company_name: String,
    pub contact_name: String,
    pub contact_email: String,
    pub website_url: String,
    pub industry: String,
    pub services: Vec<String>,
    pub retainer_tier: String,
    pub monthly_ad_spend: f64,
    pub budget_range: String,
    pub timeline: String,
    pub objectives: String,
    pub integrity_hash: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SubmissionReceipt {
    pub tracking_id: String,
    pub submitted_at: String,
    pub storage_path: String,
    pub integrity_hash: String,
    pub brief: CampaignBrief,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct RoiInputs {
    pub monthly_ad_spend: f64,
    pub average_order_value: f64,
    pub current_conversion_rate: f64,
    pub industry_vertical: String,
    pub service_intensity: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MonthlyScalingPoint {
    pub month: u32,
    pub label: String,
    pub baseline_revenue: f64,
    pub projected_revenue: f64,
    pub cumulative_lift: f64,
    pub projected_roas: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct RoiProjection {
    pub projected_roas: f64,
    pub projected_cpa: f64,
    pub baseline_cpa: f64,
    pub cpa_reduction_pct: f64,
    pub annual_revenue_projection: f64,
    pub net_revenue_lift: f64,
    pub monthly_curve: Vec<MonthlyScalingPoint>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct BriefStore {
    version: u32,
    briefs: Vec<CampaignBrief>,
}

fn briefs_store_path(app: &AppHandle) -> Result<PathBuf, String> {
    let dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to resolve app data directory: {}", e))?;
    if !dir.exists() {
        fs::create_dir_all(&dir)
            .map_err(|e| format!("Failed to create app data directory: {}", e))?;
    }
    Ok(dir.join("campaign_briefs_store.json"))
}

fn compute_integrity_hash(brief: &CampaignBrief) -> String {
    let mut hasher = Sha256::new();
    let payload = format!(
        "{}|{}|{}|{}|{}",
        brief.company_name.trim(),
        brief.contact_email.trim(),
        brief.retainer_tier.trim(),
        brief.monthly_ad_spend,
        brief.submitted_at.as_deref().unwrap_or("")
    );
    hasher.update(payload.as_bytes());
    let result = hasher.finalize();
    result.iter().map(|b| format!("{:02x}", b)).collect()
}

fn read_store(path: &PathBuf) -> Result<BriefStore, String> {
    if !path.exists() {
        return Ok(BriefStore {
            version: 1,
            briefs: Vec::new(),
        });
    }
    let content =
        fs::read_to_string(path).map_err(|e| format!("Failed to read brief store: {}", e))?;
    serde_json::from_str::<BriefStore>(&content)
        .map_err(|e| format!("Corrupted brief store JSON: {}", e))
}

fn write_store(path: &PathBuf, store: &BriefStore) -> Result<(), String> {
    let serialized = serde_json::to_string_pretty(store)
        .map_err(|e| format!("Failed to serialize brief store: {}", e))?;
    fs::write(path, serialized).map_err(|e| format!("Failed to persist brief store: {}", e))
}

fn validate_brief(brief: &CampaignBrief) -> Result<(), String> {
    if brief.company_name.trim().len() < 2 {
        return Err("Company name must be at least 2 characters.".into());
    }
    if brief.contact_name.trim().len() < 2 {
        return Err("Contact name must be at least 2 characters.".into());
    }
    let email = brief.contact_email.trim();
    if !email.contains('@') || !email.contains('.') || email.len() < 5 {
        return Err("Please provide a valid work email address.".into());
    }
    if brief.services.is_empty() {
        return Err("Select at least one service capability.".into());
    }
    if brief.monthly_ad_spend < 0.0 || !brief.monthly_ad_spend.is_finite() {
        return Err("Monthly ad spend must be a valid non-negative number.".into());
    }
    if brief.objectives.trim().len() < 10 {
        return Err("Campaign objectives must contain at least 10 characters.".into());
    }
    Ok(())
}

fn escape_csv_field(value: &str) -> String {
    if value.contains(',') || value.contains('"') || value.contains('\n') || value.contains('\r') {
        format!("\"{}\"", value.replace('"', "\"\""))
    } else {
        value.to_string()
    }
}

#[tauri::command]
pub async fn submit_campaign_brief(
    app: AppHandle,
    mut brief: CampaignBrief,
) -> Result<SubmissionReceipt, String> {
    validate_brief(&brief)?;

    let now = Utc::now().to_rfc3339();
    let short_uuid = Uuid::new_v4().to_string();
    let tracking_code = format!(
        "RZDX-{}",
        short_uuid.split('-').next().unwrap_or("000000").to_uppercase()
    );

    brief.id = Some(short_uuid);
    brief.tracking_id = Some(tracking_code.clone());
    brief.submitted_at = Some(now.clone());
    brief.status = Some("Under Review".to_string());
    let hash = compute_integrity_hash(&brief);
    brief.integrity_hash = Some(hash.clone());

    let store_path = briefs_store_path(&app)?;
    let mut store = read_store(&store_path)?;
    store.briefs.insert(0, brief.clone());
    write_store(&store_path, &store)?;

    Ok(SubmissionReceipt {
        tracking_id: tracking_code,
        submitted_at: now,
        storage_path: store_path.to_string_lossy().to_string(),
        integrity_hash: hash,
        brief,
    })
}

#[tauri::command]
pub async fn get_campaign_briefs(app: AppHandle) -> Result<Vec<CampaignBrief>, String> {
    let store_path = briefs_store_path(&app)?;
    let store = read_store(&store_path)?;
    Ok(store.briefs)
}

#[tauri::command]
pub fn calculate_roi_projection(inputs: RoiInputs) -> RoiProjection {
    let spend = inputs.monthly_ad_spend.max(2500.0);
    let aov = inputs.average_order_value.max(40.0);
    let cvr = inputs.current_conversion_rate.clamp(0.4, 15.0);

    let vertical_multiplier = match inputs.industry_vertical.as_str() {
        "Luxury & Consumer Hardware" => 1.32,
        "Automotive & Mobility" => 1.28,
        "Enterprise SaaS & FinTech" => 1.38,
        "DTC Beauty & Botanicals" => 1.24,
        _ => 1.22,
    };

    let intensity_multiplier = match inputs.service_intensity.as_str() {
        "Enterprise Apex" => 1.44,
        "Growth Swarm" => 1.26,
        _ => 1.12,
    };

    let base_roas = (2.15 + (cvr / 4.2)).min(3.8);
    let target_roas = ((base_roas * vertical_multiplier * intensity_multiplier * 100.0).round()) / 100.0;

    let baseline_cpa = ((aov / base_roas) * 1.18 * 100.0).round() / 100.0;
    let projected_cpa = ((aov / target_roas) * 0.86 * 100.0).round() / 100.0;
    let cpa_reduction_pct = (((baseline_cpa - projected_cpa) / baseline_cpa) * 100.0)
        .max(12.0)
        .min(62.0);

    let mut monthly_curve = Vec::with_capacity(12);
    let mut annual_revenue_projection = 0.0;
    let mut annual_baseline = 0.0;

    for m in 1..=12u32 {
        let ramp = 1.0 - (-0.28 * (m as f64)).exp();
        let compounding_efficiency = 1.0 + (0.032 * ((m - 1) as f64));
        let month_roas = base_roas + (target_roas - base_roas) * ramp * compounding_efficiency.min(1.18);

        let baseline_rev = spend * base_roas;
        let projected_rev = spend * month_roas;

        annual_baseline += baseline_rev;
        annual_revenue_projection += projected_rev;

        monthly_curve.push(MonthlyScalingPoint {
            month: m,
            label: format!("M{:02}", m),
            baseline_revenue: baseline_rev.round(),
            projected_revenue: projected_rev.round(),
            cumulative_lift: (annual_revenue_projection - annual_baseline).round(),
            projected_roas: (month_roas * 100.0).round() / 100.0,
        });
    }

    RoiProjection {
        projected_roas: (target_roas * 100.0).round() / 100.0,
        projected_cpa,
        baseline_cpa,
        cpa_reduction_pct: (cpa_reduction_pct * 10.0).round() / 10.0,
        annual_revenue_projection: annual_revenue_projection.round(),
        net_revenue_lift: (annual_revenue_projection - annual_baseline).round(),
        monthly_curve,
    }
}

#[tauri::command]
pub async fn export_briefs_csv(app: AppHandle) -> Result<String, String> {
    let store_path = briefs_store_path(&app)?;
    let store = read_store(&store_path)?;

    let mut csv = String::from(
        "Tracking ID,Submitted At,Status,Company,Contact Name,Email,Website,Industry,Retainer Tier,Monthly Ad Spend,Budget Range,Timeline,Services,Objectives\n",
    );

    for b in &store.briefs {
        let row = [
            escape_csv_field(b.tracking_id.as_deref().unwrap_or("")),
            escape_csv_field(b.submitted_at.as_deref().unwrap_or("")),
            escape_csv_field(b.status.as_deref().unwrap_or("Under Review")),
            escape_csv_field(&b.company_name),
            escape_csv_field(&b.contact_name),
            escape_csv_field(&b.contact_email),
            escape_csv_field(&b.website_url),
            escape_csv_field(&b.industry),
            escape_csv_field(&b.retainer_tier),
            format!("{:.0}", b.monthly_ad_spend),
            escape_csv_field(&b.budget_range),
            escape_csv_field(&b.timeline),
            escape_csv_field(&b.services.join(" | ")),
            escape_csv_field(&b.objectives),
        ]
        .join(",");
        csv.push_str(&row);
        csv.push('\n');
    }

    let export_dir = app
        .path()
        .document_dir()
        .or_else(|_| app.path().app_data_dir())
        .map_err(|e| format!("Failed to resolve export directory: {}", e))?;

    if !export_dir.exists() {
        fs::create_dir_all(&export_dir)
            .map_err(|e| format!("Failed to create export directory: {}", e))?;
    }

    let filename = format!(
        "rzdx-campaign-briefs-{}.csv",
        Utc::now().format("%Y%m%d-%H%M%S")
    );
    let export_path = export_dir.join(filename);
    fs::write(&export_path, &csv).map_err(|e| format!("Failed to write CSV export: {}", e))?;

    Ok(export_path.to_string_lossy().to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            submit_campaign_brief,
            get_campaign_briefs,
            calculate_roi_projection,
            export_briefs_csv
        ])
        .run(tauri::generate_context!())
        .expect("error while running RZDX MARKETING BEE Tauri application");
}
