<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../config/Database.php';
include_once '../models/User.php';

$database = new Database();
$db = $database->connect();
$user = new User($db);

$data = json_decode(file_get_contents("php://input"));

if (empty($data->email) || empty($data->password)) {
    http_response_code(400);
    echo json_encode(['message' => 'Incomplete data.']);
    return;
}

$userData = $user->login($data->email, $data->password);

if ($userData) {
    // In a real app, you would generate a JWT (JSON Web Token) here and send it back.
    // For now, we just confirm the login was successful.
    http_response_code(200);
    echo json_encode([
        'message' => 'Login successful.',
        'user' => $userData
    ]);
} else {
    http_response_code(401); // 401 Unauthorized
    echo json_encode(['message' => 'Login failed. Invalid credentials.']);
}
