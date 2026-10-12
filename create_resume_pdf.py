import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def generate_pdf():
    output_path = os.path.join("public", "resume.pdf")
    os.makedirs("public", exist_ok=True)
    
    # 0.45 in margins to fit perfectly on 1 standard Letter / A4 page
    margin = 32
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        leftMargin=margin,
        rightMargin=margin,
        topMargin=28,
        bottomMargin=28
    )

    styles = getSampleStyleSheet()
    
    # Custom styles
    primary_color = colors.HexColor("#1e3a8a")  # Deep professional navy/blue
    body_color = colors.HexColor("#1f2937")     # Dark charcoal
    gray_color = colors.HexColor("#4b5563")

    name_style = ParagraphStyle(
        'DocName',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        alignment=1, # Center
        textColor=primary_color
    )

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        alignment=1,
        textColor=body_color
    )

    contact_style = ParagraphStyle(
        'DocContact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        alignment=1,
        textColor=gray_color
    )

    section_heading = ParagraphStyle(
        'DocHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=12,
        textColor=primary_color,
        spaceAfter=2,
        spaceBefore=4
    )

    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.2,
        leading=10.8,
        textColor=body_color
    )

    body_bold = ParagraphStyle(
        'DocBodyBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.2,
        leading=10.8,
        textColor=body_color
    )

    bullet_style = ParagraphStyle(
        'DocBullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=10.5,
        textColor=body_color,
        leftIndent=10
    )

    story = []

    # Header
    story.append(Paragraph("RISHIKESHWARAN B R", name_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("Data Analyst | Data Scientist | ML Engineer | AI Engineer", title_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("8870790122 | rishiii22q@gmail.com | LinkedIn: Rishikeshwaran B R | GitHub: github.com/rishiii22q-pixel", contact_style))
    story.append(Spacer(1, 5))

    # Helper function for section headings
    def add_section(title):
        story.append(Paragraph(title, section_heading))
        story.append(HRFlowable(width="100%", thickness=0.8, color=colors.HexColor("#93c5fd"), spaceBefore=1, spaceAfter=3))

    # PROFESSIONAL SUMMARY
    add_section("PROFESSIONAL SUMMARY")
    summary_text = (
        "Engineering graduate focused on Data Analytics, Data Science, Machine Learning and Artificial Intelligence. "
        "Experienced in turning real-world video, sensor and business data into insights and intelligent solutions across "
        "traffic analytics, autonomous drone systems, women's safety and financial services. Published researcher in AI-powered "
        "and IoT-based systems, seeking an entry-level role where data-driven problem solving can create practical impact."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 4))

    # TECHNICAL SKILLS
    add_section("TECHNICAL SKILLS")
    skills_data = [
        ("Data Analytics:", "Excel, SQL, Data Cleaning, Data Visualization, Reporting"),
        ("Python for Data / ML:", "Pandas, NumPy, Matplotlib, OpenCV, YOLO, ByteTrack"),
        ("SQL & Databases:", "MySQL, Joins, Aggregations, Subqueries, CASE WHEN, CTEs, Window Functions"),
        ("Business Intelligence:", "Power BI"),
        ("Programming:", "Python, Java, JavaScript, HTML, CSS"),
        ("Core / Tools:", "DBMS, OOP, Data Structures and Algorithms, Git, GitHub, Raspberry Pi, Figma, VS Code")
    ]
    for category, items in skills_data:
        text = f"<b>{category}</b> {items}"
        story.append(Paragraph(text, body_style))
    story.append(Spacer(1, 4))

    # PROJECTS
    add_section("PROJECTS")
    projects_data = [
        {
            "header": "<b>Real-Time Vehicle Detection, Tracking and Traffic Analytics</b> | Python, YOLO11, ByteTrack, OpenCV, Pandas, Matplotlib",
            "bullets": [
                "<b>Problem:</b> Manual vehicle counting from traffic video is slow, inconsistent and does not scale.",
                "<b>Solution:</b> Built a real-time pipeline that detects and tracks vehicles and logs vehicle ID, class and IN/OUT counts to CSV; analyzed and visualized traffic volume and trends by vehicle type with Pandas and Matplotlib."
            ]
        },
        {
            "header": "<b>Drone Control System for Multiple Applications</b> | Python, Raspberry Pi, YOLO, Machine Learning",
            "bullets": [
                "<b>Problem:</b> Ground inspection for fire, crop disease and weeds is slow and delays emergency and farming decisions.",
                "<b>Solution:</b> Developing an AI-powered UAV that runs ML inference on live camera frames for fire detection, weed and disease detection, and population density analysis."
            ]
        },
        {
            "header": "<b>LoanLender | Digital Loan Management Platform</b> | Web Application, SQL",
            "bullets": [
                "<b>Problem:</b> Scattered loan, borrower and repayment records lead to errors and poor tracking.",
                "<b>Solution:</b> Built a centralized platform for structured borrower and repayment data with payment status tracking."
            ]
        },
        {
            "header": "<b>Isaithalammm | Music Streaming Web App</b> | JavaScript, JioSaavn API",
            "bullets": [
                "Built a responsive app consuming live JSON data from the JioSaavn API with dynamic search and playback."
            ]
        }
    ]
    for proj in projects_data:
        story.append(Paragraph(proj["header"], body_style))
        for b in proj["bullets"]:
            story.append(Paragraph(f"• {b}", bullet_style))
        story.append(Spacer(1, 2))
    story.append(Spacer(1, 2))

    # INTERNSHIPS
    add_section("INTERNSHIPS")
    internships_data = [
        ("National Small Industries Corporation Ltd. (NSIC)", "Designed wireframes and prototypes in Figma and developed them into a working webpage for internal applications; learned to present information clearly, the same skill used in dashboards and reports."),
        ("NLC India Limited, Neyveli", "Studied continuous operational data in power generation (water-level management, generator performance, grid integration), building an understanding of real-time monitoring and process parameters."),
        ("KMS Electricals", "Coordinated project tasks to engineering standards; built troubleshooting and attention to detail through motor assembly and maintenance.")
    ]
    for comp, desc in internships_data:
        story.append(Paragraph(f"<b>{comp}</b>", body_style))
        story.append(Paragraph(f"• {desc}", bullet_style))
    story.append(Spacer(1, 4))

    # PUBLICATIONS
    add_section("PUBLICATIONS")
    publications_data = [
        "Automated Smart Handbag with Enhanced Women's Safety Using Cutting-Edge Technology, Engineering Proceedings (MDPI), Paper ID: 21186.",
        "Transformations/Constraints of UAV with Dynamic Modelling, 5th International Conference on Soft Computing for Security Applications (ICSCSA-2025).",
        "Participated in the 6th Technovation Hackathon, Sharda University."
    ]
    for pub in publications_data:
        story.append(Paragraph(f"• {pub}", bullet_style))
    story.append(Spacer(1, 4))

    # EDUCATION
    add_section("EDUCATION")
    edu_data = [
        "<b>B.E. Electrical and Electronics Engineering</b>, Sri Sai Ram Institute of Technology, Chennai | 2022-2026 | CGPA: 7.49",
        "<b>Class XII</b>, Silver Jubilee Matriculation Higher Secondary School, Mayiladuthurai | 72.5%",
        "<b>Class X</b>, Silver Jubilee Matriculation Higher Secondary School, Mayiladuthurai | 84.4%"
    ]
    for edu in edu_data:
        story.append(Paragraph(edu, body_style))

    doc.build(story)
    print(f"Successfully generated {output_path} (size: {os.path.getsize(output_path)} bytes)")

if __name__ == "__main__":
    generate_pdf()
