<?php

header('Content-Type: application/json; charset=utf-8');

$students = json_decode(file_get_contents('students.json'), true);

$result = [];

$class = $_GET['class']?? '';
if ( $class === 'all'){
    $result = [];
    foreach ($students as $classStudent){
        $result = array_merge($result, $classStudent);
    }
    
}
elseif (isset($students[$class])){
    $result = $students[$class];
}
echo json_encode($result, JSON_UNESCAPED_UNICODE);
