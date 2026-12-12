if (typeof jQuery !== "undefined") {
    $("#phishing-quiz").prop("hidden", false);
    $("#quiz-fallback").prop("hidden", true);

    $("#phishing-quiz").on("submit", function (event) {
        event.preventDefault();

        const answer = $("input[name='answer']:checked").val();
        const feedback = $("#quiz-feedback");

        if (answer === "verify") {
            feedback.text("Correct. Use your school’s official IT website or help desk to verify the request.");
            feedback.removeClass("try-again").addClass("correct");
        } else {
            feedback.text("Try again. The link and the reply address both come from the suspicious message.");
            feedback.removeClass("correct").addClass("try-again");
        }
    });
}
