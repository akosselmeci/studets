<?php
require 'classroom-data.php';
$students = generateStudents();
file_put_contents(
    'students.json',
    json_encode($students,JSON_UNESCAPED_UNICODE)
);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    
    <select id="cass">
        <option value="">Válasz osztályt</option>
        <?php foreach(array_keys($students)as $class):?>
            <option value=<?=htmlspecialchars($class)?>>
            <?=$class?>
            </option>
        <?php endforeach; ?>
    </select>
    <button id="all">Teljes iskolanévsor</button>
    <button id="selected">Kiválasztott osztály</button>
    <div id="result"></div>
    <hr>
    <div id="details"></div>
    <script src="script.js"></script>
</body>
</html>

