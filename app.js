const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

app.use(express.urlencoded({ extended: true }));

// ✅ MongoDB Connection
const client = new MongoClient("mongodb://127.0.0.1:27017");

let db, resumes;

async function connectDB() {

    await client.connect();

    console.log("MongoDB Connected");

    db = client.db("resumeDB");

    resumes = db.collection("resumes");
}

connectDB();


// 🟢 HOME PAGE
app.get("/", (req, res) => {

    res.send(`

<!DOCTYPE html>

<html>

<head>

    <title>Resume Builder</title>

    <style>

        body{
            font-family:Arial;
            background:#f4f6f9;
            margin:0;
            padding:0;
        }

        .container{
            width:500px;
            margin:40px auto;
            background:white;
            padding:30px;
            border-radius:12px;
            box-shadow:0px 0px 10px rgba(0,0,0,0.2);
        }

        h1{
            text-align:center;
            color:#007bff;
        }

        label{
            font-weight:bold;
            display:block;
            margin-top:10px;
        }

        .required{
            color:red;
        }

        input, textarea{
            width:100%;
            padding:12px;
            margin-top:6px;
            border:1px solid #ccc;
            border-radius:8px;
            box-sizing:border-box;
            font-size:15px;
        }

        textarea{
            height:90px;
            resize:none;
        }

        button{
            width:100%;
            padding:12px;
            margin-top:20px;
            background:#007bff;
            color:white;
            border:none;
            border-radius:8px;
            font-size:16px;
            cursor:pointer;
        }

        button:hover{
            background:#0056b3;
        }

        .view-btn{
            background:#28a745;
        }

        .view-btn:hover{
            background:#1f7a33;
        }

        .error{
            color:red;
            font-size:14px;
            margin-top:5px;
        }

        .invalid{
            border:2px solid red;
        }

        .note{
            text-align:right;
            color:red;
            margin-bottom:10px;
        }

    </style>

</head>

<body>

    <div class="container">

        <h1>Resume Builder</h1>

        <div class="note">
            * Required Fields
        </div>

        <form
            method="POST"
            action="/resume"
            onsubmit="return validateForm()"
        >

            <!-- NAME -->
            <label>
                Full Name <span class="required">*</span>
            </label>

            <input
                type="text"
                name="name"
                id="name"
                placeholder="Enter Full Name"
            >

            <div id="nameError" class="error"></div>


            <!-- EMAIL -->
            <label>
                Email <span class="required">*</span>
            </label>

            <input
                type="text"
                name="email"
                id="email"
                placeholder="Enter Email"
            >

            <div id="emailError" class="error"></div>


            <!-- PHONE -->
            <label>
                Phone Number <span class="required">*</span>
            </label>

            <input
                type="text"
                name="phone"
                id="phone"
                placeholder="Enter Phone Number"
            >

            <div id="phoneError" class="error"></div>


            <!-- ADDRESS -->
            <label>
                Address <span class="required">*</span>
            </label>

            <input
                type="text"
                name="address"
                id="address"
                placeholder="Enter Address"
            >

            <div id="addressError" class="error"></div>


            <!-- EDUCATION -->
            <label>
                Education <span class="required">*</span>
            </label>

            <textarea
                name="education"
                id="education"
                placeholder="Enter Education"
            ></textarea>

            <div id="educationError" class="error"></div>


            <!-- SKILLS -->
            <label>
                Skills <span class="required">*</span>
            </label>

            <input
                type="text"
                name="skills"
                id="skills"
                placeholder="Enter Skills"
            >

            <div id="skillsError" class="error"></div>


            <!-- EXPERIENCE -->
            <label>
                Experience <span class="required">*</span>
            </label>

            <textarea
                name="experience"
                id="experience"
                placeholder="Enter Experience"
            ></textarea>

            <div id="experienceError" class="error"></div>


            <!-- PROJECTS -->
            <label>
                Projects <span class="required">*</span>
            </label>

            <textarea
                name="projects"
                id="projects"
                placeholder="Enter Projects"
            ></textarea>

            <div id="projectsError" class="error"></div>


            <!-- GENERATE BUTTON -->
            <button type="submit">
                Generate Resume
            </button>

            <!-- VIEW ALL RESUMES BUTTON -->
            <button
                type="button"
                class="view-btn"
                onclick="window.location.href='/resume'"
            >
                View All Resumes
            </button>

        </form>

    </div>


    <script>

        function validateForm(){

            let valid = true;

            // CLEAR ERRORS
            document.querySelectorAll(".error")
                .forEach(el => el.innerHTML = "");

            document.querySelectorAll("input, textarea")
                .forEach(el =>
                    el.classList.remove("invalid")
                );


            // NAME
            const name =
                document.getElementById("name");

            if(name.value.trim() === ""){

                document.getElementById("nameError")
                    .innerHTML = "* Name is required";

                name.classList.add("invalid");

                valid = false;
            }


            // EMAIL
            const email =
                document.getElementById("email");

            const emailPattern =
                /^[^ ]+@[^ ]+\\.[a-z]{2,3}$/;

            if(email.value.trim() === ""){

                document.getElementById("emailError")
                    .innerHTML = "* Email is required";

                email.classList.add("invalid");

                valid = false;

            }else if(!email.value.match(emailPattern)){

                document.getElementById("emailError")
                    .innerHTML = "* Enter valid email";

                email.classList.add("invalid");

                valid = false;
            }


            // PHONE
            const phone =
                document.getElementById("phone");

            const phonePattern = /^[0-9]{10}$/;

            if(phone.value.trim() === ""){

                document.getElementById("phoneError")
                    .innerHTML =
                    "* Phone number is required";

                phone.classList.add("invalid");

                valid = false;

            }else if(!phone.value.match(phonePattern)){

                document.getElementById("phoneError")
                    .innerHTML =
                    "* Enter valid 10 digit number";

                phone.classList.add("invalid");

                valid = false;
            }


            // ADDRESS
            const address =
                document.getElementById("address");

            if(address.value.trim() === ""){

                document.getElementById("addressError")
                    .innerHTML =
                    "* Address is required";

                address.classList.add("invalid");

                valid = false;
            }


            // EDUCATION
            const education =
                document.getElementById("education");

            if(education.value.trim() === ""){

                document.getElementById("educationError")
                    .innerHTML =
                    "* Education is required";

                education.classList.add("invalid");

                valid = false;
            }


            // SKILLS
            const skills =
                document.getElementById("skills");

            if(skills.value.trim() === ""){

                document.getElementById("skillsError")
                    .innerHTML =
                    "* Skills are required";

                skills.classList.add("invalid");

                valid = false;
            }


            // EXPERIENCE
            const experience =
                document.getElementById("experience");

            if(experience.value.trim() === ""){

                document.getElementById("experienceError")
                    .innerHTML =
                    "* Experience is required";

                experience.classList.add("invalid");

                valid = false;
            }


            // PROJECTS
            const projects =
                document.getElementById("projects");

            if(projects.value.trim() === ""){

                document.getElementById("projectsError")
                    .innerHTML =
                    "* Projects are required";

                projects.classList.add("invalid");

                valid = false;
            }

            return valid;
        }

    </script>

</body>

</html>

    `);

});


// 🟢 CREATE RESUME
app.post("/resume", async (req, res) => {

    const data = {

        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        address: req.body.address,
        education: req.body.education,
        skills: req.body.skills.split(","),
        experience: req.body.experience,
        projects: req.body.projects

    };

    await resumes.insertOne(data);

    res.redirect("/resume");

});


// 🟢 DISPLAY RESUMES
app.get("/resume", async (req, res) => {

    const data = await resumes.find().toArray();

    let html = `

    <html>

    <head>

        <title>All Resumes</title>

        <style>

            body{
                font-family:Arial;
                background:#f4f6f9;
                padding:20px;
            }

            h1{
                text-align:center;
                color:#007bff;
            }

            .card{
                background:white;
                width:650px;
                margin:20px auto;
                padding:20px;
                border-radius:10px;
                box-shadow:0px 0px 10px rgba(0,0,0,0.1);
            }

            .btn{
                display:inline-block;
                padding:10px 15px;
                border-radius:6px;
                text-decoration:none;
                color:white;
                margin-top:10px;
            }

            .edit{
                background:#ffc107;
                color:black;
            }

            .delete{
                background:red;
            }

            .home{
                background:#28a745;
            }

        </style>

    </head>

    <body>

        <h1>All Created Resumes</h1>

    `;

    data.forEach(r => {

        html += `

        <div class="card">

            <h2>${r.name}</h2>

            <p><b>Email:</b> ${r.email}</p>

            <p><b>Phone:</b> ${r.phone}</p>

            <p><b>Address:</b> ${r.address}</p>

            <p><b>Education:</b> ${r.education}</p>

            <p><b>Skills:</b> ${r.skills.join(", ")}</p>

            <p><b>Experience:</b> ${r.experience}</p>

            <p><b>Projects:</b> ${r.projects}</p>

            <a class="btn edit" href="/edit/${r._id}">
                Update
            </a>

            <a class="btn delete" href="/delete/${r._id}">
                Delete
            </a>

        </div>

        `;
    });

    html += `

        <center>

            <a class="btn home" href="/">
                Back To Home
            </a>

        </center>

    </body>

    </html>

    `;

    res.send(html);

});


// 🟢 DELETE
app.get("/delete/:id", async (req, res) => {

    const id = req.params.id;

    await resumes.deleteOne({
        _id: new ObjectId(id)
    });

    res.redirect("/resume");

});


// 🟢 EDIT PAGE
app.get("/edit/:id", async (req, res) => {

    const id = req.params.id;

    const data = await resumes.findOne({
        _id: new ObjectId(id)
    });

    res.send(`

    <html>

    <body>

        <h1>Edit Resume</h1>

        <form method="POST" action="/update/${data._id}">

            <input type="text" name="name" value="${data.name}" required><br><br>

            <input type="email" name="email" value="${data.email}" required><br><br>

            <input type="text" name="phone" value="${data.phone}" required><br><br>

            <input type="text" name="address" value="${data.address}" required><br><br>

            <textarea name="education">${data.education}</textarea><br><br>

            <input type="text" name="skills" value="${data.skills.join(", ")}"><br><br>

            <textarea name="experience">${data.experience}</textarea><br><br>

            <textarea name="projects">${data.projects}</textarea><br><br>

            <button type="submit">
                Update Resume
            </button>

        </form>

    </body>

    </html>

    `);

});


// 🟢 UPDATE
app.post("/update/:id", async (req, res) => {

    const id = req.params.id;

    await resumes.updateOne(

        { _id: new ObjectId(id) },

        {
            $set: {

                name: req.body.name,
                email: req.body.email,
                phone: req.body.phone,
                address: req.body.address,
                education: req.body.education,
                skills: req.body.skills.split(","),
                experience: req.body.experience,
                projects: req.body.projects

            }
        }

    );

    res.redirect("/resume");

});


// 🚀 SERVER
app.listen(3000, () => {

    console.log("Server running at http://localhost:3000");

});