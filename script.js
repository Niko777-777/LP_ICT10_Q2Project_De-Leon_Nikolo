// Navigation between pages
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// Calculate GWA function
function calculateGWA() {
    const fname = document.getElementById('fname').value.trim();
    const lname = document.getElementById('lname').value.trim();
    
    if(!fname || !lname) {
        alert('Please enter your first and last name!');
        return;
    }
    
    const grades = [
        parseFloat(document.getElementById('science').value),
        parseFloat(document.getElementById('math').value),
        parseFloat(document.getElementById('english').value),
        parseFloat(document.getElementById('filipino').value),
        parseFloat(document.getElementById('pe').value),
        parseFloat(document.getElementById('history').value)
    ];
    
    const average = grades.reduce((a,b) => a + b) / grades.length;
    const resultDiv = document.getElementById('gwaResult');
    
    let remark = '';
    if(average <= 1.5) remark = '🏆 Excellent! Dean\'s List Material!';
    else if(average <= 2.0) remark = '👍 Very Good! Keep it up!';
    else if(average <= 2.5) remark = '✅ Good job! Passing all subjects.';
    else remark = '💡 You can do better!';
    
    resultDiv.innerHTML = `
        <h3 style="color: #b30000; margin-top: 0;">📊 GWA Result</h3>
        <p><strong>Student:</strong> ${fname} ${lname}</p>
        <p><strong>Your GWA:</strong> <span style="font-size: 24px; font-weight: bold; color: #b30000;">${average.toFixed(2)}</span></p>
        <p><strong>Remark:</strong> ${remark}</p>
    `;
    resultDiv.style.display = 'block';
}

// Show club information
function showClubInfo() {
    const clubs = {
        robotics: {
            name: "🤖 Robotics Club",
            desc: "Design, build, and program robots for competitions.",
            time: "Every Tuesday 2:30-4:30 PM",
            req: "Completed Math & Science prerequisites",
            advisor: "Mr. Lunes",
            students: "15 members",
            category: "Academic"
        },
        drama: {
            name: "🎭 Drama Club",
            desc: "Learn acting techniques and perform in school plays.",
            time: "Every Wednesday 2:00-5:00 PM",
            req: "Interest in performing arts",
            advisor: "rs. Francisco",
            students: "20 members",
            category: "Arts"
        },
        basketball: {
            name: "🏀 Basketball Club",
            desc: "Practice basketball skills and compete in tournaments.",
            time: "Monday & Thursday 3:00-5:00 PM",
            req: "Sports physical examination",
            advisor: "Coach Tare",
            students: "30 members",
            category: "Sports"
        },
        music: {
            name: "🎵 Music Club",
            desc: "Learn to play instruments and perform in concerts.",
            time: "Tuesday & Thursday 2:30-4:00 PM",
            req: "Basic knowledge of music recommended",
            advisor: "Mr. De leon",
            students: "35 members",
            category: "Arts"
        },
        science: {
            name: "🔬 Science Club",
            desc: "Conduct experiments and participate in science fairs.",
            time: "Every Friday 3:00-4:30 PM",
            req: "Enrolled in at least one science class",
            advisor: "Mr. Calixihan",
            students: "25 members",
            category: "Academic"
        }
    };
    
    const selectedClub = document.getElementById('clubSelect').value;
    const club = clubs[selectedClub];
    const display = document.getElementById('clubDisplay');
    
    display.innerHTML = `
        <h3>${club.name}</h3>
        <div class="club-detail"><strong>Description:</strong> ${club.desc}</div>
        <div class="club-detail"><strong>Meeting Time:</strong> ${club.time}</div>
        <div class="club-detail"><strong>Requirements:</strong> ${club.req}</div>
        <div class="club-detail"><strong>Advisor:</strong> ${club.advisor}</div>
        <div class="club-detail"><strong>Students:</strong> ${club.students}</div>
        <div class="club-detail"><strong>Category:</strong> ${club.category}</div>
    `;
}

document.addEventListener('DOMContentLoaded', function() {

    document.getElementById('home-btn').addEventListener('click', () => showPage('home'));
    document.getElementById('calc-btn').addEventListener('click', () => showPage('calc'));
    document.getElementById('clubs-btn').addEventListener('click', () => showPage('clubs'));
    
    document.getElementById('calculate-btn').addEventListener('click', calculateGWA);
    
    document.getElementById('show-club-btn').addEventListener('click', showClubInfo);

    document.getElementById('clubSelect').addEventListener('change', showClubInfo);
    
    showClubInfo();
})