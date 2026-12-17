
$(document).ready(function () {
  // Set the maximum date of birth to today.
  const today = new Date().toISOString().split("T")[0];
  $("#dob").attr("max", today);

  function showError(field, message) {
    $("#" + field + "Error").text(message);
  }

  function clearErrors() {
    $(".error").text("");
  }

  function validateForm() {
    clearErrors();
    let valid = true;

    const name = $("#fullName").val().trim();
    const email = $("#email").val().trim();
    const phone = $("#phone").val().trim();
    const dob = $("#dob").val();
    const gender = $("#gender").val();
    const course = $("#course").val();
    const address = $("#address").val().trim();

    if (name.length < 3) {
      showError("fullName", "Please enter a name with at least 3 characters.");
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showError("email", "Please enter a valid email address.");
      valid = false;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      showError("phone", "Enter a valid 10-digit phone number.");
      valid = false;
    }

    if (!dob || dob > today) {
      showError("dob", "Please select a valid date of birth.");
      valid = false;
    }

    if (!gender) {
      showError("gender", "Please select your gender.");
      valid = false;
    }

    if (!course) {
      showError("course", "Please select a course.");
      valid = false;
    }

    if (address.length < 8) {
      showError("address", "Please enter your complete address.");
      valid = false;
    }

    if (!$("#terms").is(":checked")) {
      showError("terms", "Please confirm that your details are accurate.");
      valid = false;
    }

    return valid;
  }

  // jQuery handles form submission and sends the details to PHP using AJAX.
  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const $button = $("#submitBtn");
    $button.prop("disabled", true).find("span:first").text("Submitting...");

    $.ajax({
      url: "process2.php",
      type: "POST",
      data: $(this).serialize(),
      dataType: "json",
      success: function (response) {
        if (response.success) {
          const details = response.data;
          const rows = [
            ["Full name", details.fullName],
            ["Email address", details.email],
            ["Phone number", details.phone],
            ["Date of birth", details.dob],
            ["Gender", details.gender],
            ["Course", details.course],
            ["Address", details.address]
          ];

          // Display submitted information safely.
          const $grid = $("<div>").addClass("result-grid");

          rows.forEach(function (item) {
            const $cell = $("<div>").addClass("result-item");
            $("<small>").text(item[0]).appendTo($cell);
            $("<strong>").text(item[1]).appendTo($cell);
            $cell.appendTo($grid);
          });

          $("#result").empty()
            .append($("<h3>").text("✓ Registration successful!"))
            .append($("<p>").text("Thank you. Your submitted information is shown below."))
            .append($grid)
            .slideDown(250);

          $("#result")[0].scrollIntoView({
            behavior: "smooth",
            block: "nearest"
          });

          $("#registrationForm")[0].reset();

        } else {
          alert(response.message || "Please check your details and try again.");
        }
      },

      error: function () {
        alert("Could not connect to the PHP server. Run this project using a PHP-enabled server.");
      },

      complete: function () {
        $button.prop("disabled", false)
          .find("span:first").text("Submit registration");
      }
    });
  });
});
