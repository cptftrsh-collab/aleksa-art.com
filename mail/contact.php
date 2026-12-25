<?php
declare(strict_types=1);

$redirectBase = '../contact.html';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ' . $redirectBase . '#kontaktformular', true, 302);
    exit;
}

$name = trim((string) ($_POST['name'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));
$website = trim((string) ($_POST['website'] ?? ''));
$consent = (string) ($_POST['consent'] ?? '');

if ($website !== '') {
    header('Location: ' . $redirectBase . '#contact-success', true, 302);
    exit;
}

if ($name === '' || $message === '' || $consent !== 'yes' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header('Location: ' . $redirectBase . '#contact-error', true, 302);
    exit;
}

$safeName = preg_replace('/[\r\n]+/', ' ', $name) ?? $name;
$safeEmail = preg_replace('/[\r\n]+/', '', $email) ?? $email;
$safeMessage = str_replace(["\r\n", "\r"], "\n", $message);

$to = 'contact@aleksa-art.com';
$subject = 'Neue Nachricht ueber aleksa-art.com';
$body = "Neue Nachricht ueber das Kontaktformular von aleksa-art.com\n\n";
$body .= "Name: " . $safeName . "\n";
$body .= "E-Mail: " . $safeEmail . "\n\n";
$body .= "Nachricht:\n" . $safeMessage . "\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Aleksa Website <contact@aleksa-art.com>',
    'Reply-To: ' . $safeEmail,
    'X-Mailer: PHP/' . phpversion(),
];

$sent = mail($to, $subject, $body, implode("\r\n", $headers));

header('Location: ' . $redirectBase . ($sent ? '#contact-success' : '#contact-error'), true, 302);
exit;
