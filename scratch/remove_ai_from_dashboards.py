import os

def clean_file(filepath):
    if not os.path.exists(filepath):
        print(f"Skipping (not found): {filepath}")
        return
    print(f"Scrubbing {filepath}...")
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # List of exact label replacements to remove user-facing mentions of 'AI'
    replacements = {
        "AI Valuation & Risk verification completed.": "Automated Valuation & Risk verification completed.",
        "AI assessment confirms": "Automated assessment confirms",
        "AI estimated valuation generated.": "Estimated valuation generated.",
        "Instant CIBIL and AI check completed.": "Instant CIBIL and automated check completed.",
        "Track and trace the AI valuation and admin check progress": "Track and trace the valuation and admin check progress",
        "AI Valuation: ": "Valuation: ",
        "AI Valued Collateral": "Valued Collateral",
        "AI valuation report pending": "Valuation report pending",
        "AI evaluation and title deed review": "automated evaluation and title deed review",
        "ELIGIBLE FOR AI UNDERWRITING": "ELIGIBLE FOR AUTOMATED UNDERWRITING",
        "Submit Application for AI Risk Check": "Submit Application for Risk Assessment",
        "AI Valuation Calculator": "Valuation & LTV Calculator",
        "Simulated AI Underwriting": "Simulated Underwriting Assessment",
        "AI Recommendation:": "Underwriting Recommendation:",
        "AI Pre-screening Done": "Automated Pre-screening Done",
        "AI Engine": "System Engine",
        "High Risk Flagged by AI": "High Risk Flagged by System",
        "AI Assessment": "Risk Assessment",
        "AI check": "automated check",
        "AI checks": "automated checks",
        "AI appraisal": "automated appraisal",
        "AI eligibility score": "automated eligibility score",
        "AI model": "automated model",
        "AI risk engine": "automated risk engine",
        "AI risk factors": "automated risk factors",
        "AI risk status": "automated risk status",
        "AI risk screening": "automated risk screening",
        "AI verification": "automated verification",
        "AI-screening": "system-screening",
        "System AI": "System Auto",
        "Auto AI thresholds": "Auto Underwriting thresholds",
        "Loan Bridge AI": "Loan Bridge",
        "loanbridge.ai": "loanbridge.in"
    }

    for original, replacement in replacements.items():
        content = content.replace(original, replacement)

    # Specific replacements for labels
    staff_replacements = {
        "AI Underwriting Ratio": "Automated Underwriting Ratio",
        "AI Risk Assessment": "Automated Risk Assessment",
        "AI Eligibility": "Eligibility",
        "AI Risk Factor": "Risk Factor",
        "AI Valuation Assessment": "Asset Valuation Assessment",
        "AI Model Appraisal": "System Appraisal",
        "AI Eligibility & Valuation Details": "Automated Eligibility & Valuation Details",
        "AI Risk Score": "System Risk Score",
        "AI Risk Verification": "Risk Verification",
        "AI pre-screening": "automated pre-screening",
        "AI check status": "automated check status",
        "AI recommendation": "underwriting recommendation",
        "AI Recommendation": "Underwriting Recommendation",
        "AI Valuation": "Asset Valuation",
        "AI Appraisal": "Automated Appraisal",
        "AI Score": "Underwriting Score",
        "AI Auto-Approval": "Automated Auto-Approval",
        "AI risk dashboard": "automated risk dashboard",
        "AI Flagged": "System Flagged",
        "AI audit logs": "automated audit logs",
        "AI Settings": "System Underwriting Settings",
        "AI Settings": "System Settings",
        "AI Recommendations": "System Recommendations",
        "Auto Eligibility Check": "Auto Eligibility Check",
        "AI Risk": "Risk Tier",
        "AI Insights": "Underwriting Insights",
        "AI Decision Recommendation": "Underwriting Decision Recommendation",
        "AI Credit Requests": "System Credit Requests",
        "Loan_Bridge_AI": "Loan_Bridge"
    }

    for original, replacement in staff_replacements.items():
        content = content.replace(original, replacement)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Done!")

if __name__ == "__main__":
    files = [
        r"c:\Users\DHANUSHIYA SRI M\Desktop\Loan_brige_AI\frontend\src\app\borrower\dashboard\page.tsx",
        r"c:\Users\DHANUSHIYA SRI M\Desktop\Loan_brige_AI\frontend\src\app\staff\dashboard\page.tsx",
        r"c:\Users\DHANUSHIYA SRI M\Desktop\Loan_brige_AI\frontend\src\app\admin\dashboard\page.tsx",
        r"c:\Users\DHANUSHIYA SRI M\Desktop\Loan_brige_AI\frontend\src\app\super-admin\dashboard\page.tsx",
        r"c:\Users\DHANUSHIYA SRI M\Desktop\Loan_brige_AI\frontend\src\app\super-admin\layout.tsx"
    ]
    for filepath in files:
        clean_file(filepath)
