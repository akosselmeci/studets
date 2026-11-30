
document.getElementById('all').addEventListener('click', function() {
    loadStudents('all');
});

document.getElementById('selected').addEventListener('click', function() {

    const selectedClass = document.getElementById('cass').value;

    if (selectedClass === '') {
        alert('Válassz osztályt!');
        return;
    }

    loadStudents(selectedClass);
});

document.getElementById('cass').addEventListener('change', function() {
    if (this.value !== '') {
        loadStudents(this.value);
    }
});
let currentStudents = [];

function loadStudents(className) {

    fetch('ajax.php?class=' + encodeURIComponent(className))
        .then(response => response.json())
        .then(students => {

            let html = `
                <h2>${className === 'all' ? 'Teljes iskolanévsor' : className + ' osztály'}</h2>

                <table border="1" cellpadding="8">
                    <tr>
                        <th>Név</th>                        
                        <th>Osztály</th>
                        <th>Nem</th>
                    </tr>
            `;

            students.forEach((student,index) => {
                html += `
                    <tr>
                        <td ><a href="#" onclick="showDetails(${index});return false;">${student.lastname} ${student.firstname}</a></td>
                        
                        <td>${student.class}</td>
                        <td>${student.isBoy ? 'Fiú' : 'Lány'}</td>
                    </tr>
                `;
            });

            html += '</table>';

            document.getElementById('result').innerHTML = html;
        })
        .catch(error => console.error(error));
     
}
function showDetails(index)
{
    const student = currentStudents[index];

    let html = `
        <h2>
            ${student.lastname}
            ${student.firstname}
        </h2>

        <p>Osztály: ${student.class}</p>

        <table border="1">
            <tr>
                <th>Tantárgy</th>
                <th>Jegyek</th>
                <th>Átlag</th>
            </tr>
    `;

    for (const subject in student.subjects)
    {
        const grades = student.subjects[subject];

        const average =
            grades.reduce((a, b) => a + b, 0)
            / grades.length;

        html += `
            <tr>
                <td>${subject}</td>
                <td>${grades.join(', ')}</td>
                <td>${average.toFixed(2)}</td>
            </tr>
        `;
    }

    html += '</table>';

    document.getElementById('details').innerHTML = html;
}


