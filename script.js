    

        function greetUser(){
            let username = document.getElementById("name").value;

            document.getElementById("greeting").innerHTML =
            "Hello, " + username;
        }

        function changeColor(box,color){
            box.style.backgroundColor = color;
        }
