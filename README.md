# Internal Tools Access Form

### How i implemeted the regex validation

So forst i used a regex pattern `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` (which i got through gpt) to check if the email format is valid. Then I divided the email string by the "@" symbol and named the second part "domain".
I stored all blocked domains like gmail.com, yahoo.com etc in an array and used includes() to check if the user's domain matches the one i added in the blocked domains array.

### Character count validation

I just used length property on the reason string. Every time the user types, the onChange handler updates the state and displays the current length.
Then while submission i used the condition to check whether the length of the submitted "reason" is greater than 20 characters or not.

### Form Validation

I created two validation functions: one foe "email" and one for "reason".
When the user submits the form, I call both functions and only proceed if both return true. The validation also gets triggered on input change if there was already an error showing, so users get immediate feedback when they fix their mistake which improves the user experience

### Success State

I used a simple boolean state called "submitted". When form validates successfully, i set it to true. Then I used AnimatePresence from "motion"(animation library) to swap between the form and success message with smooth transitions.

### Design System

I used CSS custom properties (the ones already defined in globals.css) and referenced them through Tailwind classes. For colors i used the colors that were told in the assignment repo.

## Problem I Faced

The biggest issue i faced while building was the design constraints, like while creating something so minimal and actually making it look nice, i have to use an animation library (i am familiar with notion so i used that)

A small bug i faced was that the error messages were jumping the layout when they appeared because i didn't account for the height. Fixed that by using `height: 0` in the initial state and `height: "auto"` in animate state, i also added a min-height to the conatiner so that the layout doesn't shift

The deployment with netlify is pretty straight forward so that went smoothly
