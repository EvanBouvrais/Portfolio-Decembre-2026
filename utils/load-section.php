<?php

    $sections = [
        'AboutMe' => 'AboutMe.php',
        'ComparOperator' => 'ComparOperator.php',
        'RoguelikeRPG' => 'RoguelikeRPG.php',
        'Spooderfy' => 'Spooderfy.php',
        'Socials' => 'Socials.php'
    ];

    $section = $_GET['section'] ?? '';

    if (!isset($sections[$section])) {
        http_response_code(404);
        exit('Section introuvable');
    }

    require __DIR__ . '/../partials/' . $sections[$section];

?>