$(document).ready(function() {

    // --- 1. MOUSEOVER/OUT EVENTS ---
    $('h1, h2').mouseover(function() {
        $(this).css('color', '#07a');
    }).mouseout(function() {
        $(this).css('color', '');
    });

    // --- 2. CLICK EVENTS (Botanic Names) ---
    $('.botanic').hide();
    $('.imgdiv').hide();

    $('.flower').click(function() {
        $('.botanic').hide();
        $(this).children('.botanic').show();
    });

    // --- 3. HOVER EVENT (Flower Images) ---
    $('.pic').hover(
        function(evt) {
            var imgId = "#" + $(this).attr('title');
            var x = evt.pageX + 150;
            var y = evt.pageY;

            $(imgId).css({
                top: y,
                left: x
            }).show();
        },
        function() {
            var imgId = "#" + $(this).attr('title');
            $(imgId).hide();
        }
    );

    // --- 4. KEYPRESS EVENT ---
    $(document).keypress(function(evt) {
        var keyPressed = String.fromCharCode(evt.which).toLowerCase();
        window.location = "#" + keyPressed;
    });

});