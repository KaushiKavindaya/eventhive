<?php

/**
 * Event Model
 *
 * This class handles all database operations related to the 'events' table.
 * It follows the Model part of the MVC pattern. Its only job is to interact
 * with the database and return the results.
 */
class Event
{
    // --- Properties ---
    private $conn;
    private $table = 'events';

    // --- Constructor ---

    /**
     * Constructor to initialize the model with a database connection.
     *
     * @param PDO $db The database connection object from Database.php.
     */
    public function __construct($db)
    {
        $this->conn = $db;
    }

    // --- Public Methods ---

    /**
     * Get events from the database, with an option to filter by category slug.
     *
     * @param string|null $categorySlug The URL-friendly slug of the category to filter by (e.g., 'musical-indoor').
     * @return PDOStatement The prepared statement object with the results, ready to be fetched.
     */
    public function read($categorySlug = null)
    {
        // The base query joins the events table with users and categories.
        $query = 'SELECT
                    e.id,
                    e.title,
                    e.image_url,
                    e.venue,
                    e.event_date,
                    e.status,
                    c.name as category_name,
                    u.name as organizer_name,
                    -- This subquery efficiently finds the minimum ticket price for each event.
                    (SELECT MIN(tt.price) FROM ticket_types tt WHERE tt.event_id = e.id) as price
                  FROM
                    ' . $this->table . ' e
                  LEFT JOIN
                    users u ON e.organizer_id = u.id
                  LEFT JOIN
                    categories c ON e.category_id = c.id';

        // If a category slug is provided, we add a WHERE clause to the query.
        if ($categorySlug) {
            $query .= ' WHERE c.slug = :category_slug';
        }

        // Always order the events by their date.
        $query .= ' ORDER BY e.event_date ASC';

        // Prepare the SQL statement.
        $stmt = $this->conn->prepare($query);

        // If we are filtering, we must bind the slug parameter to prevent SQL injection.
        if ($categorySlug) {
            $stmt->bindParam(':category_slug', $categorySlug);
        }

        // Execute the query.
        $stmt->execute();

        return $stmt;
    }

    /**
     * Get a single event by its ID, including all its associated ticket types.
     *
     * @param int $id The ID of the event to fetch.
     * @return array|false An associative array with the complete event data, or false if not found.
     */
    public function read_single($id)
    {
        // Query to get the main details for one specific event.
        $query = 'SELECT
                    e.id,
                    e.title,
                    e.description,
                    e.image_url,
                    e.venue,
                    e.event_date,
                    e.status,
                    c.name as category_name,
                    u.name as organizer_name
                  FROM
                    ' . $this->table . ' e
                  LEFT JOIN
                    users u ON e.organizer_id = u.id
                  LEFT JOIN
                    categories c ON e.category_id = c.id
                  WHERE
                    e.id = :id
                  LIMIT 1';

        // Prepare and execute the main event query.
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $id, PDO::PARAM_INT);
        $stmt->execute();

        $event_data = $stmt->fetch(PDO::FETCH_ASSOC);

        // If the event was found, we run a second query to get its tickets.
        if ($event_data) {
            $ticket_query = 'SELECT id, name, price, quantity
                              FROM ticket_types
                              WHERE event_id = :event_id
                              ORDER BY price ASC';

            $ticket_stmt = $this->conn->prepare($ticket_query);
            $ticket_stmt->bindParam(':event_id', $id, PDO::PARAM_INT);
            $ticket_stmt->execute();

            // Attach the array of ticket types to our main event data array.
            $event_data['ticket_types'] = $ticket_stmt->fetchAll(PDO::FETCH_ASSOC);
        }

        return $event_data;
    }

    // Future methods for creating, updating, or deleting events would go here.
    // public function create($data) { ... }
    // public function update($id, $data) { ... }
    // public function delete($id) { ... }
}
