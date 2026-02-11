define([
    'jquery'
], function ($) {
    'use strict';

    return function (config, element) {
        $(document).ready(function() {
            
           
            $('#chatbot-trigger-btn').click(function() {
                $('#chatbot-window').fadeToggle('fast'); 
            });

            
            $('#chatbot-close-btn').click(function() {
                $('#chatbot-window').fadeOut('fast');
            });
            
            function sendMessage() {
                var inputField = $('#chat-input');
                var messageText = inputField.val().trim();

                if (messageText !== "") {
                    var userHtml = '<div class="message user"><p>' + messageText + '</p></div>';
                    $('.chat-body').append(userHtml);
                    inputField.val('');

                    var chatBody = $('.chat-body');
                    chatBody.scrollTop(chatBody[0].scrollHeight);
                }
            }
           
            $('#chat-send').click(function() {
                sendMessage();
            });

            $('#chat-input').keypress(function(e) {
                if(e.which == 13) {
                    sendMessage();
                }
            });

        });
    };
});