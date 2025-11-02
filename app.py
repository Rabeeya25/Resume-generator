import os

def get_user_details():
    """Collect user input for resume and cover letter"""
    return {
        "name": input("Enter your name: "),
        "email": input("Enter your email: "),
        "phone": input("Enter your phone number: "),
        "education": input("Enter your education details: "),
        "skills": input("Enter your skills (comma-separated): "),
        "work_experience": input("Enter your work experience: "),
        "projects": input("Enter your project details: "),
    }

def generate_resume():
    """Generate a resume from the template"""
    user_data = get_user_details()

    with open("resume_template.txt", "r") as file:
        template = file.read()

    resume_content = template.format(**user_data)

    with open("generated_resume.txt", "w") as file:
        file.write(resume_content)

    print("✅ Resume generated successfully! Check 'generated_resume.txt'.")

def generate_cover_letter():
    """Generate a cover letter from the template"""
    user_data = get_user_details()
    user_data.update({
        "hiring_manager": input("Enter hiring manager's name: "),
        "job_position": input("Enter job position: "),
        "company": input("Enter company name: "),
    })

    with open("cover_letter_template.txt", "r") as file:
        template = file.read()

    cover_letter_content = template.format(**user_data)

    with open("generated_cover_letter.txt", "w") as file:
        file.write(cover_letter_content)

    print("✅ Cover Letter generated successfully! Check 'generated_cover_letter.txt'.")

if __name__ == "__main__":
    print("1. Generate Resume")
    print("2. Generate Cover Letter")
    choice = input("Enter your choice: ")

    if choice == "1":
        generate_resume()
    elif choice == "2":
        generate_cover_letter()
    else:
        print("Invalid choice.")
