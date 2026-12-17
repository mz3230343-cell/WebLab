<?php
// Receive and validate registration details on the server.
header("Content-Type: application/json; charset=UTF-8");

function clean_input($value) {
    return trim($value ?? "");
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Invalid request method."
    ]);
    exit;
}

$fullName = trim($_POST["fullName"] ?? "");
$email = trim($_POST["email"] ?? "");
$phone = trim($_POST["phone"] ?? "");
$dob = trim($_POST["dob"] ?? "");
$gender = trim($_POST["gender"] ?? "");
$course = trim($_POST["course"] ?? "");
$address = trim($_POST["address"] ?? "");
$terms = $_POST["terms"] ?? "";

$errors = [];

if (strlen($fullName) < 3) {
    $errors[] = "Enter a valid full name.";
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Enter a valid email address.";
}
if (!preg_match("/^[0-9]{10}$/", $phone)) {
    $errors[] = "Enter a valid 10-digit phone number.";
}
$date = DateTime::createFromFormat("Y-m-d", $dob);
if (!$date || $date->format("Y-m-d") !== $dob || $dob > date("Y-m-d")) {
    $errors[] = "Enter a valid date of birth.";
}
$allowedGenders = ["Male", "Female", "Prefer not to say"];
if (!in_array($gender, $allowedGenders, true)) {
    $errors[] = "Select a valid gender.";
}
$allowedCourses = [
    "Computer Science and Engineering",
    "Information Science and Engineering",
    "Electronics and Communication Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Business Administration",
    "Other"
];
if (!in_array($course, $allowedCourses, true)) {
    $errors[] = "Select a valid course.";
}
if (strlen($address) < 8) {
    $errors[] = "Enter a complete address.";
}
if ($terms !== "yes") {
    $errors[] = "Please accept the confirmation.";
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => implode(" ", $errors)
    ]);
    exit;
}

// Return validated information to the browser for formatted display.
echo json_encode([
    "success" => true,
    "message" => "Registration completed successfully.",
    "data" => [
        "fullName" => clean_input($fullName),
        "email" => clean_input($email),
        "phone" => clean_input($phone),
        "dob" => clean_input($dob),
        "gender" => clean_input($gender),
        "course" => clean_input($course),
        "address" => clean_input($address)
    ]
]);
?>
