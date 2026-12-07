<?php
/**
 * @author Kovács László
 *
 * Array usage practice
 */

const DATA = [
    'lastnames' => [
        'Major',
        'Riz',
        'Kard',
        'Pum',
        'Víz',
        'Kandisz',
        'Patta',
        'Para',
        'Pop',
        'Remek',
        'Ének',
        'Szalmon',
        'Ultra',
        'Dil',
        'Git',
        'Har',
        'Külö',
        'Harm',
        'Zsíros B.',
        'Virra',
        'Kasza',
        'Budipa',
        'Bekre',
        'Fejet',
        'Minden',
        'Bármi',
        'Lapos',
        'Bor',
        'Mikorka',
        'Szikla',
        'Fekete',
        'Rabsz',
        'Kalim',
        'Békés',
        'Szenyo',
    ],
    'firstnames' => [
        'men' => ['Ottó', 'Pál', 'Elek', 'Simon', 'Ödön', 'Kálmán', 'Áron', 'Elemér', 'Szilárd', 'Csaba'],
        'women' => ['Anna', 'Virág', 'Nóra', 'Zita', 'Ella', 'Viola', 'Emma', 'Áron', 'Mónika', 'Dóra', 'Blanka',
            'Piroska', 'Lenke', 'Mercédesz', 'Olga', 'Rita',]
    ],
    'classes' => [
        '11a', '11b', '11c', '12a', '12b', '12c',
    ],
    'subjects' => ['math', 'history', 'biology', 'chemistry', 'physics', 'informatics', 'alchemy', 'astrology', ],
];

function generateStudents(): array
{
    $students = [];

    foreach (DATA['classes'] as $class)
    {
        $numberOfStudents = random_int(10, 15);

        $students[$class] = [];

        for ($i = 0; $i < $numberOfStudents; $i++)
        {
            $isBoy = (bool)random_int(0, 1);

            if ($isBoy)
            {
                $firstname =
                    DATA['firstnames']['men']
                    [array_rand(DATA['firstnames']['men'])];
            }
            else
            {
                $firstname =
                    DATA['firstnames']['women']
                    [array_rand(DATA['firstnames']['women'])];
            }

            $lastname =
                DATA['lastnames']
                [array_rand(DATA['lastnames'])];

            $countSubjects = random_int(5, 8);

            $selectedSubjects =
                array_rand(
                    array_flip(DATA['subjects']),
                    $countSubjects
                );

            $subjects = [];

            foreach ((array)$selectedSubjects as $subject)
            {
                $gradeCount = random_int(3, 8);

                for ($j = 0; $j < $gradeCount; $j++)
                {
                    $subjects[$subject][] =
                        random_int(1, 5);
                }
            }

            $total = 0;
            $count = 0;

            foreach ($subjects as $grades)
            {
                $total += array_sum($grades);
                $count += count($grades);
            }

            $average =
                round($total / $count, 2);

            $students[$class][] = [
                'lastname' => $lastname,
                'firstname' => $firstname,
                'class' => $class,
                'isBoy' => $isBoy,
                'subjects' => $subjects,
                'average' => $average
            ];
        }
    }

    return $students;
}