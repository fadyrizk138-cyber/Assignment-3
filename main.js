//Part1: Core Modules
//--------------------

// (q-1)

/* 
const fs = require ('fs')

const readable = fs.createReadStream ('./big.txt' , {encoding:'utf-8'})

readable.on('data' , (chunk)=>{
    console.log(chunk);
    
});


    readable.on('end' , () =>{
        console.log('finished');
        
    })

    readable.on('error' , (error)=>{
        console.error('erorr' , error);
        
    })
--------------------------------------------------------------------------------------- */

//(q-2)

/* const { error } = require('console')
const fs = require ('fs')

const readable = fs.createReadStream ('./source.txt', {encoding:'utf-8'})
const writeable = fs.createWriteStream ('./destintaion.txt', {encoding:'utf-8'})


readable.pipe(writeable)

readable.on('end' , ()=>{
    console.log('File copied using streams');
    
})

readable.on ('error' , (error)=>{
    console.error('errorwrite' ,error);
    
})
-------------------------------------------------------------------------------------------- */

//(q-3)

/* const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");


const inputFile = "./data.txt";
const outputFile = "./data.txt.gz";


const readable = fs.createReadStream(inputFile);
const gzip = zlib.createGzip();
const writable = fs.createWriteStream(outputFile);


pipeline(
  readable,
  gzip,
  writable,
  (error) => {
    if (error) {
      console.error("Pipeline failed:");
    } else {
      console.log("File compressed successfully!");
    }
  }
);
---------------------------------------------------------------------------------------------------- */

//Part2: Simple CRUD Operations Using HTTP :

//(q-1)
/* 
const { log } = require("console")
const fs = require ("fs")
const http = require ("http")
const { join } = require("path")

const server = http.createServer((req,res)=>{
    if(req.method === "POST" && req.url ==="/Users"){
        let body = ""
        req.on ("data" , chunk =>{
            body += chunk
        })

        req.on('end' , ()=>{
            const newUser = JSON.parse(body)
        });

        fs.readFile("Users.json" , "ut8",(error , data)=>{
            if(error){
                res.writeHead(500 , {"content-type":"application/json"});
                return res.end(JSON.stringify({message: "server error"}))
            }

            let Users = JSON.parse(data)
            const exists = Users.find(u => u.email === newUser.email);
            
            if(exists){
                res.writeHead(400 , {"content-type":"application/json"});
                return res.end(JSON.stringify({message: "email already exists"}))
            }
            Users.push(newUser)
            fs.writeFile("users.json", JSON.stringify(Users,null,2),(error)=>{
                 if(error){
                res.writeHead(500 , {"content-type":"application/json"});
                return res.end(JSON.stringify({message: "server error"}))
            }

            res.writeHead(201,{"content-type":"application/json"});
            res.end(JSON.stringify({MESSAGE:"USER ADDED SUCCESSFUL"}))

            })
        })
    }else{
        res.writeHead(404)
        res.end("not found")
    }
})

server.listen(3000,()=>{
    console.log("server running on port 3000");
    
})
---------------------------------------------------------------- */
// (q-3)
/* 
const http = require('http');
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'users.json');
const PORT = 3000;


function loadUsers(callback) {
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) return callback(err);
    try {
      const arr = JSON.parse(data);
      if (!Array.isArray(arr)) throw new Error('Data is not an array');
      callback(null, arr);
    } catch (parseErr) {
      callback(parseErr);
    }
  });
}

function saveUsers(users, callback) {
  const tmp = DATA_FILE + '.tmp';
  const json = JSON.stringify(users, null, 2);
  fs.writeFile(tmp, json, 'utf8', (err) => {
    if (err) return callback(err);
    fs.rename(tmp, DATA_FILE, callback);
  });
}

const server = http.createServer((req, res) => {
 
  if (req.method !== 'DELETE') {
    res.writeHead(405, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ message: 'Method Not Allowed' }));
  }

  
  const urlParts = req.url.split('/').filter(Boolean);
 
  if (urlParts.length !== 2 || urlParts[0] !== 'user') {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ message: 'Not Found' }));
  }

  const idRaw = urlParts[1];

  const id = /^\d+$/.test(idRaw) ? Number(idRaw) : idRaw;

  loadUsers((err, users) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ message: 'Server error reading data' }));
    }

 
    const idx = users.findIndex(u => {
    
      if (typeof u.id === 'number' && typeof id === 'number') return u.id === id;
      return String(u.id) === String(id);
    });

    if (idx === -1) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ message: 'User ID not found.' }));
    }


    users.splice(idx, 1);

    saveUsers(users, (saveErr) => {
      if (saveErr) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ message: 'Server error saving data' }));
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ message: 'User deleted successfully.' }));
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server running at localhost:${PORT1}`);
  console.log(`DELETE /user/:id  (e.g. DELETE /user/1)`);

})

--------------------------------------------------------------------------------------------------- */
//(q-4)
/* const http = require("http");
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "users.json");
const PORT = 3000;

const server = http.createServer((req, res) => {

  if (req.method === "GET" && req.url === "/user") {
    fs.readFile(DATA_FILE, "utf8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "Error reading file" }));
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(data); 
    });
  }

  else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Not Found" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running:${PORT}`);
});---------------------------------------------------------------------------------- */

//(q-5)

/*if (req.method === 'GET' && req.url.startsWith('/user/')) {
  const parts = req.url.split('/');
  const id = Number(parts[2]);

  fs.readFile('users.json', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "Error reading file" }));
    }

    const users = JSON.parse(data);
    const user = users.find(u => u.id === id);

    if (!user) {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "User ID not found." }));
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(user));
  });

  return;
}-----------------------------------------------------------------------------------  */

//Part3: Node Internals (3 Grades):
//(q-1)
//دالة تستخدم ف ال node وتسخدم  بشكل غير متزامن بالرغم انه single thread وتقوم بالتنفيذ عندما تكون جاهزة
//----------------------------------

//(q-2)
//هى مكتبة مكتوبة بال c/c++ تسمى libuv وتنفذ العمليات خارج ال java script thread 
//-----------------------------------

//(q-3)
//1- (Call Stack).
	//	عندما يجد عملية غير متزامنة مثل:
	//	قراءة ملف
	//	Timeout
	//	طلب HTTP
///	يرسلها إلى livuv.
	//	عند الانتهاء، يتم وضع النتيجة في Event Queue.
	//	عندما يصبح الـ Call Stack فارغًا، يقوم الـ Event Loop بنقل النتيجة وتشغيل الـ callback
//---------------------------------------



//(q-4)
//callstack 
//هو المكان الزى ينفذ فيه العمليات المتزامنة سطر بسطر

//event queue
//هو الذى يحتوى ع مجموعات من ال callback الجاهزة للتنفيذ بعد  انتهاء ال callstack

//event loop
//هو المتحكم  فى ال callstack و event queue فاذا كانت ال stack فارغة ينقل ال callbacl
//-------------------------------------------

//(q-5)
//هو عبارة عن 4 thread غارغين يستخدمها libuv لتشغيل المهام الثقيلة مثل التعامل مع ال fs و crypto و dns 
//---------------------------------------------



//(q-6)
//non-blocking 
// use with callback , promises, await ,async
//يرسل مع os ,libuv 
// عند اللنتهاء يعاد الى event loop


//blocking
//يوقف كل شئ حتى ينتهى وينفذ مباشرة 
//---------------------------------------



