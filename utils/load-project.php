<?php

    $projects = [
        'ComparOperator' => 'ComparOperator.php',
        'RoguelikeRPG' => 'RoguelikeRPG.php',
        'Spooderfy' => 'Spooderfy.php'
    ];

    $project = $_GET['project'] ?? '';

    if (!isset($projects[$project])) {
        http_response_code(404);
        exit('Projet introuvable');
    }

    $partialsPath = __DIR__ . '/../partials';
    $projectsPath = $partialsPath . '/projects';
    $filePath = $projectsPath . '/ComparOperator.php';

    require __DIR__ . '/../partials/projects/' . $projects[$project];

?>