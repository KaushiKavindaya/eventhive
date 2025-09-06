<?php
class User
{
    private $conn;
    private $table = 'users';

    public function __construct($db)
    {
        $this->conn = $db;
    }

    /**
     * Register a new user.
     * Hashes the password before storing it.
     */
    public function register($name, $email, $password)
    {
        // Check if email already exists
        $query = 'SELECT id FROM ' . $this->table . ' WHERE email = :email';
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            return false; // Email already exists
        }

        // Hash the password for security
        $password_hash = password_hash($password, PASSWORD_BCRYPT);

        // Create new user
        $query = 'INSERT INTO ' . $this->table . ' (name, email, password) VALUES (:name, :email, :password)';
        $stmt = $this->conn->prepare($query);

        // Sanitize and bind data
        $name = htmlspecialchars(strip_tags($name));
        $email = htmlspecialchars(strip_tags($email));

        $stmt->bindParam(':name', $name);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':password', $password_hash);

        if ($stmt->execute()) {
            return true;
        }
        return false;
    }

    /**
     * Log in a user.
     * Verifies the email and password hash.
     */
    public function login($email, $password)
    {
        $query = 'SELECT id, name, email, password FROM ' . $this->table . ' WHERE email = :email LIMIT 1';
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();

        if ($stmt->rowCount() == 1) {
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            // Verify the submitted password against the hashed password in the database
            if (password_verify($password, $user['password'])) {
                // Return user data (without the password) on success
                return [
                    'id' => $user['id'],
                    'name' => $user['name'],
                    'email' => $user['email']
                ];
            }
        }
        return false; // Login failed
    }
}
