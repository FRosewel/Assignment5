// Simple client-side validation for contact form
document.addEventListener('DOMContentLoaded', function(){
  var form = document.getElementById('contactForm');
  if(!form) return;

  form.addEventListener('submit', function(e){
    var email = document.getElementById('email');
    var pwd = document.getElementById('password');
    var cpwd = document.getElementById('confirmPassword');
    var errors = [];

    // HTML5 will handle required and email type, but add extra checks
    if(pwd.value.length < 8){
      errors.push('Password must be at least 8 characters long.');
    }
    if(pwd.value !== cpwd.value){
      errors.push('Password and Confirm Password must match.');
    }

    if(errors.length){
      e.preventDefault();
      alert(errors.join('\n'));
    }
  });
});
