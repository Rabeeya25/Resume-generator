function generateResume() {
  const template = document.getElementById('templateSelect').value;

  if (template === 'template1') {
    generateTemplate1();
  } else if (template === 'template2') {
    generateTemplate2();
  } else if (template === 'template3') {
    generateTemplate3();
  }
}

function getFormData() {
  return {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    education: document.getElementById('education').value,
    skills: document.getElementById('skills').value,
    experience: document.getElementById('experience').value,
    projects: document.getElementById('projects').value,
    certifications: document.getElementById('certifications').value,
    achievements: document.getElementById('achievements').value,
  };
}

function generateTemplate1() {
  const data = getFormData();
  document.getElementById("resumeOutput").innerHTML = `
    <div style="font-family: Arial; padding: 20px;">
      <h1 style="color: #2c3e50;">${data.name}</h1>
      <p><strong>Email:</strong> ${data.email} | <strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Education:</strong> ${data.education}</p>
      <p><strong>Skills:</strong> ${data.skills}</p>
      <p><strong>Experience:</strong> ${data.experience}</p>
      <p><strong>Projects:</strong> ${data.projects}</p>
      <p><strong>Certifications:</strong> ${data.certifications}</p>
      <p><strong>Achievements:</strong> ${data.achievements}</p>
    </div>
  `;
}

function generateTemplate2() {
  const data = getFormData();
  document.getElementById("resumeOutput").innerHTML = `
    <div style="border: 1px solid #000; padding: 20px; font-family: Georgia;">
      <h2 style="text-align: center;">${data.name}</h2>
      <p style="text-align: center;"><strong>Email:</strong> ${data.email} | <strong>Phone:</strong> ${data.phone}</p>
      <hr>
      <p><strong>Education:</strong> ${data.education}</p>
      <p><strong>Skills:</strong> ${data.skills}</p>
      <p><strong>Experience:</strong> ${data.experience}</p>
      <p><strong>Projects:</strong> ${data.projects}</p>
      <p><strong>Certifications:</strong> ${data.certifications}</p>
      <p><strong>Achievements:</strong> ${data.achievements}</p>
    </div>
  `;
}

function generateTemplate3() {
  const data = getFormData();
  document.getElementById("resumeOutput").innerHTML = `
    <div style="background-color: #f5f5f5; padding: 30px; font-family: 'Segoe UI';">
      <h1 style="color: #0066cc;">${data.name}</h1>
      <p><strong>Email:</strong> ${data.email} | <strong>Phone:</strong> ${data.phone}</p>
      <div style="margin-bottom: 10px;"><strong>🎓 Education:</strong> ${data.education}</div>
      <div style="margin-bottom: 10px;"><strong>🛠 Skills:</strong> ${data.skills}</div>
      <div style="margin-bottom: 10px;"><strong>🏢 Experience:</strong> ${data.experience}</div>
      <div style="margin-bottom: 10px;"><strong>📂 Projects:</strong> ${data.projects}</div>
      <div style="margin-bottom: 10px;"><strong>📜 Certifications:</strong> ${data.certifications}</div>
      <div><strong>🏆 Achievements:</strong> ${data.achievements}</div>
    </div>
  `;
}
