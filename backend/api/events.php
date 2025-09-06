<?php

/**
 * EventHive API Endpoint for Events
 *
 * This script is the central controller for handling all API requests related to events.
 */

// -----------------------------------------------------------------------------
//  1. HEADERS & CORS PREFLIGHT HANDLING
//     This block must be at the very top of the file.
// -----------------------------------------------------------------------------

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: OPTIONS,GET,POST,PUT,DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// The browser sends an OPTIONS request first to ask for permission.
// We respond with a 200 OK status and exit, which tells the browser it's safe to proceed.
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}


// -----------------------------------------------------------------------------
//  2. INCLUDES & INITIALIZATION
//     THE ERROR IS ALMOST CERTAINLY RELATED TO THIS SECTION.
// -----------------------------------------------------------------------------

// This path means "go up one level from 'api' to 'backend', then go into 'config'".
include_once '../config/Database.php';

// This path means "go up one level from 'api' to 'backend', then go into 'models'".
// DOUBLE-CHECK that you have a folder named 'models' and a file named 'Event.php' inside it.
include_once '../models/Event.php';


// Instantiate the database and get a connection object.
$database = new Database();
$db = $database->connect();

// Instantiate the event model.
// This line (previously line 32) will now work because 'Event.php' has been successfully included.
$event = new Event($db);


// -----------------------------------------------------------------------------
//  3. API ROUTING LOGIC
//     Determines what to do based on the URL parameters.
// -----------------------------------------------------------------------------

$event_id = isset($_GET['id']) ? intval($_GET['id']) : null;
$category_slug = isset($_GET['category']) ? $_GET['category'] : null;

// Route 1: Get a single event by its ID
if ($event_id) {
    $result = $event->read_single($event_id);
    if ($result) {
        http_response_code(200);
        echo json_encode($result);
    } else {
        http_response_code(404);
        echo json_encode(['message' => 'Event not found.']);
    }

    // Route 2: Get a list of all events (with an optional category filter)
} else {
    $result = $event->read($category_slug);
    $num = $result->rowCount();

    if ($num > 0) {
        $events_arr = array();
        while ($row = $result->fetch(PDO::FETCH_ASSOC)) {
            extract($row);
            $price_value = isset($price) && $price !== null ? (float)$price : 0.00;
            $event_item = array(
                'id' => $id,
                'title' => $title,
                'image_url' => $image_url,
                'venue' => $venue,
                'event_date' => $event_date,
                'status' => $status,
                'category_name' => $category_name,
                'price' => $price_value
            );
            array_push($events_arr, $event_item);
        }
        http_response_code(200);
        echo json_encode($events_arr);
    } else {
        // Return an empty array, which is better for the frontend than a message.
        http_response_code(200);
        echo json_encode([]);
    }
}
