function votingChecker()
 {
    let repeat = true;
    while (repeat) 
        {
            let name = prompt("Enter your name:");
            let age = parseInt(prompt("Enter your age:"));
            if (age >= 18) {
                alert("Hello " + name + ", you are eligible to vote.");
            } else {
                alert("Sorry " + name + ", you are not eligible to vote.");
            }
            repeat = confirm("Do you want to check again?");
        }
 alert("Goodbye!");
}
votingChecker();
