let currentStudents = [];

document
    .getElementById('all')
    .addEventListener(
        'click',
        showAllStudents
    );

document
    .getElementById('selected')
    .addEventListener(
        'click',
        showSelectedClass
    );

document
    .getElementById('cass')
    .addEventListener(
        'change',
        classChanged
    );

function showAllStudents()
{
    loadStudents('all');
}

function showSelectedClass()
{
    const selectedClass =
        document.getElementById('cass').value;

    if (selectedClass === '')
    {
        alert('Válassz osztályt!');
        return;
    }

    loadStudents(selectedClass);
}

function classChanged()
{
    if (this.value !== '')
    {
        loadStudents(this.value);
    }
}

function loadStudents(className)
{
    fetch(
        'ajax.php?class=' +
        encodeURIComponent(className)
    )
    .then(response => response.json())
    .then(students =>
    {
        currentStudents = students;
        console.log(currentStudents);
        renderStudentList(
            students,
            className
        );

        renderSchoolStatistics(
            students
        );

        document
            .getElementById('details')
            .innerHTML = '';
    })
    .catch(error =>
    {
        console.error(error);
    });
}

function renderStudentList(
    students,
    className
)
{
    let html = `
        <h2>
        ${
            className === 'all'
            ? 'Teljes iskolanévsor'
            : className + ' osztály'
        }
        </h2>

        <table border="1" cellpadding="8">

            <tr>
                <th>Név</th>
                <th>Osztály</th>
                <th>Nem</th>
                <th>Átlag</th>
            </tr>
    `;

    students.forEach(
        (student,index) =>
    {
        html += `
            <tr>

                <td>
                    <a href="#"
                       onclick="
                       showDetails(${index});
                       return false;
                       ">
                       ${student.lastname}
                       ${student.firstname}
                    </a>
                </td>

                <td>
                    ${student.class}
                </td>

                <td>
                    ${
                        student.isBoy
                        ? 'Fiú'
                        : 'Lány'
                    }
                </td>

                <td>
                    ${student.average}
                </td>

            </tr>
        `;
    });

    html += '</table>';

    document
        .getElementById('result')
        .innerHTML = html;
}

function showDetails(index)
{
    console.log("Index:", index);
    console.log("currentStudents:", currentStudents);

    const student = currentStudents[index];

    console.log("student:", student);

    if (!student)
    {
        alert("student undefined");
        return;
    }

    renderStudentDetails(student);
}

function renderStudentDetails(student)
{
    let html = `
        <h2>
            ${student.lastname}
            ${student.firstname}
        </h2>

        <p>
            Osztály:
            ${student.class}
        </p>

        <p>
            Tanuló átlaga:
            ${student.average}
        </p>

        <table border="1">

            <tr>
                <th>Tantárgy</th>
                <th>Jegyek</th>
                <th>Átlag</th>
            </tr>
    `;

    for (const subject in student.subjects)
    {
        const grades =
            student.subjects[subject];

        const average =
            grades.reduce(
                (a,b) => a + b,
                0
            ) / grades.length;

        html += `
            <tr>

                <td>
                    ${subject}
                </td>

                <td>
                    ${grades.join(', ')}
                </td>

                <td>
                    ${average.toFixed(2)}
                </td>

            </tr>
        `;
    }

    html += '</table>';

    document
        .getElementById('details')
        .innerHTML = html;
}

function renderSchoolStatistics(students)
{
    let schoolTotal = 0;
    let schoolCount = 0;

    let subjectStats = {};

    students.forEach(student =>
    {
        for (const subject in student.subjects)
        {
            const grades =
                student.subjects[subject];

            if (!subjectStats[subject])
            {
                subjectStats[subject] = [];
            }

            subjectStats[subject]
                .push(...grades);

            schoolTotal +=
                grades.reduce(
                    (a,b)=>a+b,
                    0
                );

            schoolCount +=
                grades.length;
        }
    });

    let html = `
        <h3>
            Iskolai átlag:
            ${(schoolTotal / schoolCount).toFixed(2)}
        </h3>

        <table border="1">

            <tr>
                <th>Tantárgy</th>
                <th>Átlag</th>
            </tr>
    `;

    for (const subject in subjectStats)
    {
        const grades =
            subjectStats[subject];

        const average =
            grades.reduce(
                (a,b)=>a+b,
                0
            ) / grades.length;

        html += `
            <tr>

                <td>
                    ${subject}
                </td>

                <td>
                    ${average.toFixed(2)}
                </td>

            </tr>
        `;
    }

    html += '</table>';

    document
        .getElementById('stats')
        .innerHTML = html;
}