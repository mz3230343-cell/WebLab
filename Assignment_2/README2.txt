EDUREGISTER - ONLINE STUDENT REGISTRATION FORM

FILES
-----
index2.html   - Registration form structure (HTML)
style2.css    - Page design and responsive styling (CSS)
script2.js    - Client-side validation and jQuery AJAX submission
process2.php  - Server-side validation and response (PHP)

TECHNOLOGIES USED
-----------------
1. HTML5
2. CSS3
3. JavaScript
4. jQuery 3.7.1 (loaded from the official jQuery CDN)
5. PHP

HOW TO RUN ON MAC
-----------------
PHP must be installed. Open Terminal and check:

    php -v

1. Keep all four code files in the same folder.
2. In Terminal, move into this folder. For example:

    cd ~/Desktop/online_registration_form

3. Start PHP's built-in development server:

    php -S localhost:8000

4. Open this address in your browser:

    http://localhost:8000

5. Fill the form and click "Submit registration".
6. The browser sends the details to process2.php using jQuery AJAX.
   PHP validates the data and returns a JSON response. The submitted
   information is then displayed in the confirmation section.

IMPORTANT
---------
Do not open index2.html by double-clicking it (file://). PHP will not
execute that way. Use the PHP server or a PHP-enabled web host.

CLOUD HOSTING
-------------
To host this assignment online, upload the files to a PHP-enabled
hosting service. A static host such as GitHub Pages or ordinary
VS Code Live Server cannot execute PHP. After uploading, open the
hosted index.php/index2.html page using the URL provided by the host.

This demonstration validates and displays submitted details; it does
not save registrations permanently in a database.
