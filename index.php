<?php

require 'classroom-data.php';

$students = generateStudents();

file_put_contents(
    'students.json',
    json_encode(
        $students,
        JSON_UNESCAPED_UNICODE
    )
);

?>

<!DOCTYPE html>
<html lang="hu">

<head>
    <meta charset="UTF-8">
    <title>Iskolai nyilvántartás</title>
</head>

<body>

    <select id="cass">

        <option value="">
            Válassz osztályt
        </option>

        <?php foreach(array_keys($students) as $class): ?>

            <option value="<?= htmlspecialchars($class) ?>">
                <?= $class ?>
            </option>

        <?php endforeach; ?>

    </select>

    <button id="all">
        Teljes iskolanévsor
    </button>

    <button id="selected">
        Kiválasztott osztály
    </button>

    <hr>

    <div id="result"></div>

    <hr>

    <div id="details"></div>

    <hr>

    <h2>Iskolai statisztika</h2>

    <div id="stats"></div>

    <script src="script.js"></script>

</body>
</html>
