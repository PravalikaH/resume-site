$(document).ready(function () {
  // Footer year (all pages)
  $("#year").text(new Date().getFullYear());

  // Greeting (home page)
  var h = new Date().getHours();
  var msg = h < 12 ? "Good Morning!" : h < 17 ? "Good Afternoon!" : "Good Evening!";
  $("#greeting").text(msg);

  // Collapsible sections (resume page)
  $(".section").first().show();
  $(".toggle").css("cursor", "pointer").click(function () {
    $(this).next(".section").slideToggle();
  });

  // Expand / collapse all buttons
  $("#expandAll").click(function () { $(".section").slideDown(); });
  $("#collapseAll").click(function () { $(".section").slideUp(); });
});