import { useState, useEffect, useRef } from "react";
import "./index.css";

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const globalStyle = document.createElement("style");
globalStyle.textContent = `
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
  @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-4px)} 75%{transform:translateX(4px)} }
  * { box-sizing: border-box; }
  body { margin: 0; background: #F4F6FB; }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: #F4F6FB; }
  ::-webkit-scrollbar-thumb { background: #D1D5DB; border-radius: 3px; }
`;
if (!document.getElementById("bca-global-style")) {
  globalStyle.id = "bca-global-style";
  document.head.appendChild(globalStyle);
}


// ─── COMPLETE QUESTION BANKS ─────────────────────────────────────────────────

const SUBJECTS = {
  "Mobile Programming": {
    code: "CACS351",
    color: "#FF6B6B",
    emoji: "📱",
    chapters: ["Ch1: Intro","Ch2: Android Architecture","Ch3: Activity Lifecycle","Ch4: Intent & Components","Ch5: Fragment","Ch6: Views & Widgets","Ch7: Layouts","Ch8: Menus, Dialogs & Toast","Ch9: Event Handling","Ch10: SQLite","Ch11: ListView/RecyclerView/Adapter","Ch12: Content Provider, JSON, API","Ch13: Permissions, Location, Map","Ch14: Manifest, APK","Ch15: iOS / Swift"],
    priority: ["Ch2: Android Architecture","Ch3: Activity Lifecycle","Ch4: Intent & Components","Ch5: Fragment","Ch7: Layouts","Ch10: SQLite","Ch11: ListView/RecyclerView/Adapter","Ch8: Menus, Dialogs & Toast"],
    theory: [
      "What is a mobile device? Explain different categories of mobile devices.",
      "What is a smart mobile device? Explain different platforms used for mobile devices.",
      "What do you mean by mobile application development approaches? Explain in detail.",
      "Explain different features of mobile devices.",
      "What is Android? Explain its major features.",
      "What is iOS? Write short notes on iOS programming.",
      "List and explain any four popular programming languages used for mobile application development.",
      "What is surface manager library? How does DVM differ from ART?",
      "Explain the strengths of Android as a mobile platform.",
      "Write short notes on Android, iOS, DVM, and ART.",
      "Explain Android architecture with suitable block diagram.",
      "Explain the layers of Android architecture.",
      "What is the role of Linux kernel in Android architecture?",
      "Explain Android Runtime and its components.",
      "Explain Application Framework in Android.",
      "Explain the libraries layer in Android.",
      "In Android architecture, which is the topmost layer? Explain.",
      "Explain Android architecture and its working flow.",
      "Draw Android architecture and explain each layer briefly.",
      "Write short notes on Linux Kernel, Framework, Runtime, and Applications in Android.",
      "What is an Activity in Android?",
      "Explain activity lifecycle with suitable diagram.",
      "Describe all activity lifecycle methods.",
      "What is the purpose of onCreate()?",
      "What is the purpose of onStart(), onResume(), onPause(), onStop(), and onDestroy()?",
      "Which lifecycle callback is called when an activity becomes visible but not interactive?",
      "Which method is called once when activity starts?",
      "Which callback is invoked after onStop() to bring back an activity?",
      "Explain the lifecycle of an Android activity with real flow.",
      "Differentiate active, paused, stopped, and destroyed states of an activity.",
      "What is Intent in Android?",
      "Differentiate between explicit and implicit intent.",
      "Explain how data is passed from one activity to another.",
      "What is Bundle in Android?",
      "Explain Activity, Service, BroadcastReceiver, and ContentProvider.",
      "What is the role of Intent in Android application?",
      "Explain communication between Android components.",
      "Which method is used to launch a new activity?",
      "Explain explicit and implicit intent with example.",
      "How can an application send data to another activity?",
      "What is a Fragment?",
      "Why is Fragment needed in Android applications?",
      "Differentiate between Activity and Fragment.",
      "Explain fragment lifecycle.",
      "How can a fragment be added to an activity?",
      "What is the use of fragments in Android?",
      "Explain dynamic fragment management.",
      "Explain how to navigate between fragments.",
      "Explain fragment lifecycle with suitable diagram.",
      "Write short notes on fragment transaction.",
      "What is View in Android?",
      "Explain common UI controls used in Android.",
      "Explain Spinner with suitable example.",
      "Explain RecyclerView with suitable example.",
      "Explain ListView with example.",
      "Explain GridView with example.",
      "Differentiate between ListView and RecyclerView.",
      "What is the role of EditText, Button, TextView, CheckBox, RadioButton?",
      "Which view supports both vertical and horizontal scrolling?",
      "Explain View and ViewGroup.",
      "Explain different layouts used in Android.",
      "Differentiate between RelativeLayout and ConstraintLayout.",
      "Explain important attributes of LinearLayout.",
      "Explain AbsoluteLayout, FlowLayout, FrameLayout, GridLayout, and TableLayout.",
      "Which layout is used for custom UI design?",
      "Explain layout hierarchy in Android.",
      "Which XML attribute defines orientation in LinearLayout?",
      "Compare RelativeLayout, LinearLayout, and ConstraintLayout.",
      "Explain layout parameters in Android.",
      "Write short notes on ViewGroup and layouts.",
      "Explain option menu, context menu, and popup menu.",
      "What is AlertDialog? Explain with example.",
      "What is Toast? Explain its use.",
      "How to create popup menu in Android?",
      "Explain dialog boxes supported in Android.",
      "What is context menu? Explain with suitable example.",
      "What is popup menu? Explain with suitable example.",
      "Explain custom dialog in Android.",
      "Explain positive, negative, and neutral buttons in AlertDialog.",
      "Write short notes on Toast and Dialog.",
      "What is event in Android?",
      "Explain event handling with suitable example.",
      "How many ways are there to handle events in Android?",
      "Explain OnClickListener.",
      "Explain how button click event is handled.",
      "What is the role of listener in Android?",
      "Explain event delegation model in Android.",
      "Differentiate between XML onClick and programmatic event handling.",
      "Write short notes on listeners and callbacks.",
      "Explain event-driven programming in Android.",
      "What is SQLite?",
      "Explain SQLiteOpenHelper class.",
      "What are different data types supported by SQLite?",
      "Explain onCreate() and onUpgrade() in SQLiteOpenHelper.",
      "How to create database and tables in Android?",
      "Explain insertion, update, delete, and retrieval in SQLite.",
      "Explain CRUD operations in Android SQLite.",
      "Explain local database support in Android.",
      "What is Cursor in SQLite?",
      "Explain database helper class with example.",
      "Explain ArrayAdapter and CursorAdapter.",
      "Differentiate between ListView and RecyclerView.",
      "Explain GridView with example.",
      "Explain use of ListView in Android.",
      "Explain adapter concept in Android.",
      "What is CursorAdapter?",
      "What is ArrayAdapter?",
      "What is ViewHolder pattern?",
      "Explain RecyclerView and its advantages.",
      "Explain ViewPager briefly.",
      "What is Content Provider?",
      "Explain retrieval of content from remote server.",
      "What is JSON? Explain with example.",
      "How to decode JSON data in Android application?",
      "Explain API use in Android.",
      "Explain Volley library.",
      "Which class is used for handling API response in Volley?",
      "Explain JsonObjectRequest.",
      "Explain internet-based data communication in Android.",
      "Write notes on Content Provider, JSON, and API.",
      "Which permissions are required for location in Android?",
      "Explain ACCESS_FINE_LOCATION and ACCESS_COARSE_LOCATION.",
      "Explain how to display current location in Android.",
      "Explain how to generate API key for Google Map.",
      "Explain Google Map integration steps.",
      "What permission is needed for internet and location?",
      "Write notes on map marker and location permission.",
      "Draw hierarchical directory structure of Android application.",
      "Explain AndroidManifest.xml.",
      "Which file acts as entry declaration point of Android application?",
      "How can you use string and string-array in Android?",
      "What does APK file contain?",
      "How to generate signed APK?",
      "Explain resources folder in Android.",
      "Explain role of res/layout, res/values, and manifest.",
      "What is the significance of AndroidManifest.xml?",
      "Write notes on strings.xml, AndroidManifest.xml, and APK.",
      "Define ViewController.",
      "What do you mean by view hierarchy in iOS programming?",
      "Explain different UI controls used in iOS programming.",
      "Explain UIKit briefly.",
      "Explain Optional in Swift.",
      "Explain let keyword in Swift.",
      "Differentiate UILabel and UITextView.",
      "Explain view controller and navigation in iOS.",
      "Write short notes on Swift basics.",
    ],
    programming: [
      "Write a basic Android program structure and explain its parts.",
      "Write a simple Android app to display a message on screen.",
      "Write a Swift program to calculate factorial of a number.",
      "Write a Swift program to find largest and smallest number using ternary operator.",
      "Write a Swift program to sum all elements of a 1-D array.",
      "Write an Android program demonstrating activity lifecycle using Toast/log messages.",
      "Write code to display lifecycle method calls on screen.",
      "Create two activities and explain the lifecycle transition between them.",
      "Write an Android program using explicit intent to open another activity.",
      "Write a program to pass name, age, and address from one activity to another.",
      "Write a program to open a webpage using implicit intent.",
      "Write a program to send data using Bundle.",
      "Develop an Android application with two fragments in one activity.",
      "Write a program to add fragment dynamically.",
      "Write a program to switch between fragments.",
      "Create a fragment to show student details when a list item is clicked.",
      "Develop an app to display 8 programming languages in ListView.",
      "Develop a GridView app displaying apps/images and names.",
      "Create an app using Spinner for item selection.",
      "Create a RecyclerView example.",
      "Write a program using EditText, Button, and TextView.",
      "Create a calculator app using layout.",
      "Develop a distance converter app using layout.",
      "Develop a rectangle perimeter calculator using layout.",
      "Create a UI using ConstraintLayout.",
      "Create a form using LinearLayout and RelativeLayout.",
      "Develop an app with popup menu and display selected item.",
      "Develop an app to calculate factorial using AlertDialog and display result in Toast.",
      "Develop an app to calculate simple interest using customized dialog box.",
      "Create an app with option menu and context menu.",
      "Show a Toast on button click.",
      "Write a program using setOnClickListener().",
      "Create an app handling button click event.",
      "Create an app that changes text on click.",
      "Create an app using multiple click listeners.",
      "Develop an app to insert and display student records using SQLite.",
      "Develop an app to create BookStore table and display book records.",
      "Develop an app to create Bank table and display customer details.",
      "Develop an app to create Hospital table and display doctor details.",
      "Develop an app to create College table and display student details.",
      "Develop app to display students in ListView and details in fragment.",
      "Develop app showing logos/images in GridView.",
      "Develop app showing programming languages in GridView.",
      "Create RecyclerView app.",
      "Build app using ArrayAdapter.",
      "Build app using CursorAdapter.",
      "Develop app to retrieve data from remote server.",
      "Develop app using Volley to fetch JSON.",
      "Parse JSON response and display it in TextView/ListView.",
      "Create simple API-calling Android app.",
      "Develop Google Map app with marker.",
      "Write program to locate current location.",
      "Add runtime location permission handling.",
      "Write manifest entries for map and internet usage.",
      "Write a short Android project structure and explain folders.",
      "Demonstrate use of string and string-array in Android.",
      "Write steps to generate signed APK.",
      "Show manifest declaration of activity and permissions.",
      "Write Swift program to calculate factorial using function.",
    ],
    mcqs: [
      {q:"Android is basically a:",o:["Browser","Operating System","Compiler","Database"],a:1},
      {q:"DVM stands for:",o:["Dalvik Virtual Machine","Dynamic Virtual Memory","Device Virtual Model","Data Visual Machine"],a:0},
      {q:"ART stands for:",o:["Android Runtime","Advanced Runtime Tool","App Resource Tool","Android Resource Table"],a:0},
      {q:"Which is a mobile platform?",o:["Android","Windows Paint","Notepad","Oracle SQL"],a:0},
      {q:"Smart mobile devices generally support:",o:["Only calling","Apps, internet, sensors, multimedia","Only SMS","Only games"],a:1},
      {q:"Topmost layer of Android architecture is:",o:["Linux Kernel","Libraries","Applications","Runtime"],a:2},
      {q:"Linux Kernel in Android mainly handles:",o:["UI design","Hardware abstraction and core services","XML parsing","Toast messages"],a:1},
      {q:"Android Runtime includes:",o:["SQLite only","DVM/ART and core libraries","Only widgets","Only layouts"],a:1},
      {q:"Application Framework provides:",o:["UI and system services for apps","Database only","Internet only","Camera only"],a:0},
      {q:"Which is a layer of Android architecture?",o:["Application Framework","ViewGroup only","RecyclerView only","Spinner only"],a:0},
      {q:"First callback method of an activity is usually:",o:["onStart()","onResume()","onCreate()","onPause()"],a:2},
      {q:"When activity becomes visible, the callback is:",o:["onStop()","onStart()","onDestroy()","onPause()"],a:1},
      {q:"Which method is called when the activity comes to foreground for interaction?",o:["onResume()","onStop()","onDestroy()","onRestart()"],a:0},
      {q:"Method called after onStop() when activity restarts:",o:["onPause()","onRestart()","onDestroy()","onBegin()"],a:1},
      {q:"Which is not an activity lifecycle method?",o:["onCreate()","onResume()","onBegin()","onPause()"],a:2},
      {q:"Intent is mainly used to:",o:["Design layout","Communicate between Android components","Create tables","Manage permissions only"],a:1},
      {q:"Method used to start another activity:",o:["startActivity()","openActivity()","beginIntent()","setActivity()"],a:0},
      {q:"Explicit intent is used when:",o:["Target component is known","Internet is off","Database is used","Map is displayed"],a:0},
      {q:"Bundle is used to:",o:["Store layout files","Pass key-value data","Create menus","Build fragments only"],a:1},
      {q:"Which is an Android component?",o:["Activity","Service","BroadcastReceiver","All of these"],a:3},
      {q:"Fragment is:",o:["Full OS layer","Reusable portion of UI and behavior","Database engine","Network permission"],a:1},
      {q:"A fragment is usually hosted inside:",o:["SQLite","Activity","Manifest only","Gradle"],a:1},
      {q:"Which is a fragment lifecycle method?",o:["onCreateView()","onBegin()","onExecute()","onCall()"],a:0},
      {q:"Fragment transaction is used to:",o:["Encode URL","Add/replace/remove fragments","Run SQL","Show Toast only"],a:1},
      {q:"Fragment becomes visible usually around:",o:["onResume()","onDestroy()","onStop()","onDetach()"],a:0},
      {q:"Spinner is used for:",o:["Dropdown selection","Image editing","Database creation","Sound playing"],a:0},
      {q:"RecyclerView is mainly used to:",o:["Display large scrollable datasets","Handle GPS","Launch activity","Store SQL data"],a:0},
      {q:"Which class manages appearance and format on screen?",o:["View","Intent","Adapter","Manifest"],a:0},
      {q:"EditText is used for:",o:["Showing image","User text input","Map marker","SQL query"],a:1},
      {q:"Which view is older compared to RecyclerView?",o:["GridView","ListView","Spinner","CheckBox"],a:1},
      {q:"XML attribute for LinearLayout direction is:",o:["android:gravity","android:orientation","android:id","android:text"],a:1},
      {q:"RelativeLayout arranges children:",o:["Relative to each other","In table form only","In dropdown only","Randomly"],a:0},
      {q:"Modern recommended layout for complex UI:",o:["AbsoluteLayout","ConstraintLayout","TableLayout only","FlowLayout only"],a:1},
      {q:"AbsoluteLayout is:",o:["Flexible and recommended","Old and not preferred","Mandatory","A database"],a:1},
      {q:"LinearLayout arranges views:",o:["Only diagonally","Horizontally or vertically","In circular pattern","By SQL query"],a:1},
      {q:"Temporary popup message in Android is shown using:",o:["AlertDialog","Toast","Spinner","Service"],a:1},
      {q:"Popup menu is:",o:["Floating menu anchored to a view","Lifecycle callback","Database helper","Manifest tag"],a:0},
      {q:"Positive button click in AlertDialog is handled by:",o:["onClick()","onCancel()","onPause()","onStop()"],a:0},
      {q:"Context menu usually appears on:",o:["Long press","App install","Device boot","SQL insert"],a:0},
      {q:"Toast is used for:",o:["Long data storage","Brief feedback message","Map rendering","XML parsing"],a:1},
      {q:"Event handling in Android commonly uses:",o:["Listeners","Cookies","Adapters only","Fragments only"],a:0},
      {q:"Method used to register click listener:",o:["setOnClickListener()","setViewClick()","startListener()","clickRegister()"],a:0},
      {q:"Button click callback method is commonly:",o:["onTouch() only","onClick()","onBegin()","onMove()"],a:1},
      {q:"Android programming style is largely:",o:["Event-driven","Compiler-driven","Hardware-only","Network-only"],a:0},
      {q:"Listener is used to:",o:["Wait for and respond to user action","Store SQL tables","Display map","Encode data"],a:0},
      {q:"SQLite is a:",o:["Server-based DBMS only","Lightweight embedded database","Compiler","Layout manager"],a:1},
      {q:"Helper class for SQLite database creation is:",o:["SQLiteManager","SQLiteOpenHelper","DBFragment","CursorAdapter"],a:1},
      {q:"Method called when database is first created:",o:["onStop()","onCreate()","onResume()","onBegin()"],a:1},
      {q:"Method called when DB version changes:",o:["onUpgrade()","onMove()","onPause()","onOpenOnly()"],a:0},
      {q:"CRUD stands for:",o:["Create, Read, Update, Delete","Code, Run, Upload, Download","Call, Read, Use, Draw","Create, Resume, Update, Design"],a:0},
      {q:"Adapter is used to:",o:["Connect data source to UI component","Change permission","Start service","Handle GPS only"],a:0},
      {q:"CursorAdapter is mainly used with:",o:["Database cursor data","Network ping","Map location","Audio stream"],a:0},
      {q:"ViewPager is used for:",o:["Swiping pages/fragments","Creating SQL table","Showing popup menu","Runtime permission"],a:0},
      {q:"RecyclerView is preferred because of:",o:["Better performance and flexible layouts","Less code always","No adapter required","No layout manager needed"],a:0},
      {q:"GridView is mainly used to show:",o:["Items in grid form","Lifecycle methods","Manifest entries","Only buttons"],a:0},
      {q:"JSON stands for:",o:["Java Standard Object Notation","JavaScript Object Notation","Java Source Object Node","Joint System Object Notation"],a:1},
      {q:"Volley is commonly used for:",o:["Database upgrade","Network requests","Layout rendering","APK signing"],a:1},
      {q:"JsonObjectRequest belongs to:",o:["Volley","SQLite","Fragment","RecyclerView"],a:0},
      {q:"Internet access permission in Android is:",o:["ACCESS_FINE_LOCATION","INTERNET","CALL_PHONE","CAMERA"],a:1},
      {q:"ContentProvider is used to:",o:["Share and manage app data","Design layout","Draw map","Create popup menu"],a:0},
      {q:"Fine location permission is:",o:["ACCESS_WIFI_STATE","ACCESS_FINE_LOCATION","INTERNET","READ_CONTACTS"],a:1},
      {q:"Coarse location permission is:",o:["ACCESS_COARSE_LOCATION","ACCESS_NETWORK","ACCESS_MAP","ACCESS_GPS"],a:0},
      {q:"Method used when Google Map is ready:",o:["getMapAsync()","openMapNow()","onMapStart()","setMapReady()"],a:0},
      {q:"Marker on map is used to:",o:["Indicate location","Open SQL","Show Toast","Create adapter"],a:0},
      {q:"AndroidManifest.xml is used to:",o:["Store images","Declare app components and permissions","Run SQL queries","Display Toast"],a:1},
      {q:"Folder usually storing layout XML files:",o:["res/layout","res/rawcode","java/layout","manifest/layout"],a:0},
      {q:"APK stands for:",o:["Android Package","Android Program Kit","App Permission Key","Android Project Kernel"],a:0},
      {q:"String resources are commonly kept in:",o:["strings.xml","manifest.xml","app.java","DBHelper.java"],a:0},
      {q:"Signed APK is needed mainly for:",o:["App distribution/release","Opening dialog","Fragment loading","Grid display"],a:0},
      {q:"In Swift, constant is declared using:",o:["var","let","const","final"],a:1},
      {q:"Optional in Swift means:",o:["Required value only","Value may or may not exist","Integer only","Text only"],a:1},
      {q:"UILabel is used to:",o:["Display text","Fetch JSON","Store database","Handle intent"],a:0},
      {q:"UITextView is mainly used for:",o:["Multi-line text display/input","Runtime permissions","GPS control","APK signing"],a:0},
      {q:"ViewController in iOS is responsible for:",o:["Managing screen/view logic","Database server","Android manifest","SQL helper"],a:0},
    ],
  },

  "Distributed System": {
    code: "CACS352",
    color: "#4ECDC4",
    emoji: "🌐",
    chapters: ["Ch1: Introduction","Ch2: Architectures & Middleware","Ch3: Communication","Ch4: Naming & Directory Services","Ch5: Clock Synchronization","Ch6: Consistency & Replication","Ch7: RPC","Ch8: Distributed Transactions","Ch9: Recovery & Fault Tolerance","Ch10: Migration & Virtualization","Ch11: Security & Attacks","Ch12: Election Algorithms"],
    priority: ["Ch2: Architectures & Middleware","Ch3: Communication","Ch5: Clock Synchronization","Ch6: Consistency & Replication","Ch7: RPC","Ch8: Distributed Transactions","Ch12: Election Algorithms"],
    theory: [
      "What is a distributed system? Explain its characteristics.",
      '"Distributed system is a single coherent system to its end user." Justify the statement with features and challenges.',
      "Explain the goals of distributed systems.",
      "Explain different types of distributed systems.",
      "Distinguish distributed system from centralized system.",
      "Explain the issues of distributed systems.",
      "Explain the basic model of distributed systems.",
      "Write short notes on: distributed system, characteristics, goals, challenges.",
      "Why do distributed systems appear as a single system to users?",
      "Explain advantages and disadvantages of distributed systems.",
      "What is the role of resource sharing in distributed systems?",
      "Differentiate between layered, object-based, and peer-to-peer architecture in distributed system.",
      "Explain different architecture styles of distributed system.",
      "Explain client-server architecture in distributed system.",
      "Explain peer-to-peer architecture with features.",
      "What is middleware? Explain its role in distributed systems.",
      "Explain architectural styles in distributed systems in detail.",
      "Explain separation of concerns in layered architecture.",
      "What part is tasked with aiding communication and facilitating interaction among applications in distributed systems?",
      "Explain the role of middleware with suitable block diagram.",
      "Write short notes on: middleware, layered architecture, client-server, peer-to-peer.",
      "Why is middleware important in distributed systems?",
      "Differentiate client-server and peer-to-peer models.",
      "Define name, address and identifier. Explain the types of communication in distributed systems.",
      "Explain synchronous communication with suitable diagram.",
      "Explain asynchronous communication with suitable example.",
      "Explain persistent and transient communication.",
      "Explain message-oriented communication.",
      "Explain interprocess communication in distributed systems.",
      "Explain remote procedure call (RPC) as a communication mechanism.",
      "Explain remote invocation model in distributed systems.",
      "What are sockets in distributed systems? Explain briefly.",
      "Write short notes on: synchronous, asynchronous, persistent asynchronous communication, message passing.",
      "Differentiate synchronous and asynchronous communication.",
      "Differentiate transient and persistent communication.",
      "What is the main goal of remote procedure call?",
      "Define name, address and identifier with examples.",
      "Explain structured naming scheme of an entity.",
      "Explain types of name resolution algorithms in distributed systems.",
      "Explain directory services in distributed systems.",
      "What is DNS? Explain.",
      "What is LDAP? Explain briefly.",
      "Explain the identification of processes on remote systems.",
      "Explain forwarding pointers for mobile entities.",
      "Write short notes on: naming, name resolution, directory service, LDAP.",
      "Why is naming important in distributed systems?",
      "Differentiate identifier and address.",
      "Explain physical clock synchronization algorithm in detail.",
      "Explain Berkeley algorithm with suitable diagram.",
      "Explain network time protocol (NTP) briefly.",
      "What are physical clock and logical clock? Explain.",
      "What do you mean by logical clock? Explain Lamport's logical clock.",
      "Why is clock synchronization needed in distributed systems?",
      "Explain logical clocks associated with events.",
      "Differentiate physical clock and logical clock.",
      "Explain the importance of time ordering in distributed systems.",
      "Write short notes on: logical clock, Berkeley algorithm, NTP, event ordering.",
      "Explain event ordering using Lamport timestamps.",
      "Explain why global clock is difficult in distributed systems.",
      "What is replication? Explain data-centric consistency models with suitable examples.",
      "Explain different types of data-centric consistency models.",
      "Explain client-centric consistency models.",
      "Explain sequential consistency.",
      "Explain strict consistency.",
      "Explain causal consistency.",
      "Explain eventual consistency.",
      "What is data centric consistency model? Explain its types.",
      "Why is replication used in distributed systems?",
      "Explain the advantages and issues of replication.",
      "Write short notes on: replication, sequential consistency, eventual consistency, client initiated replication.",
      "Why are replicas used? How does consistency affect replicated data?",
      "Differentiate strict and sequential consistency.",
      "What is RPC? Explain the RPC process in brief.",
      "Explain remote procedure call and its working process with suitable diagram.",
      "Explain how RPC process is achieved through groups.",
      "Explain call by value, call by reference and call by move in context of RPC.",
      "Explain marshalling and parameter passing in RPC.",
      "What are stubs in RPC?",
      "Explain advantages and disadvantages of RPC.",
      "What is the role of client stub and server stub?",
      "Write short notes on: RPC, stubs, parameter passing, marshalling.",
      "Draw block diagram of RPC operation.",
      "Explain step-by-step flow of RPC request and reply.",
      "Compare RPC with message-oriented communication.",
      "Explain distributed commit.",
      "Explain two-phase commit with suitable diagram.",
      "Explain three-phase commit briefly.",
      "What are transaction coordinator and participant roles?",
      "What are the different phases of two-phase commit?",
      "Explain recovery considerations in distributed commit.",
      "What is coordinator failure in distributed transaction?",
      "Explain how distributed commit ensures atomicity.",
      "Explain distributed transactions with example.",
      "Write short notes on: commit protocol, coordinator, participant, atomic commit.",
      "Why is distributed commit needed?",
      "What happens if coordinator fails?",
      "Explain fault tolerance in distributed systems.",
      "What are the different faults that can target distributed systems?",
      "Explain transient, intermittent, and permanent faults.",
      "Explain distributed checkpointing.",
      "Explain message logging.",
      "Explain crash recovery in distributed systems.",
      "What are the types of failure that may occur in distributed systems?",
      "Write short notes on: fault tolerance, checkpointing, message logging, recovery.",
      "Why is checkpointing useful?",
      "Differentiate transient and permanent failure.",
      "How does message logging assist recovery?",
      "Why is distributed operating system needed?",
      "Differentiate between network operating system and distributed operating system.",
      "What is migration? Explain migration models.",
      "What is virtualization? Explain different types of virtualization with examples.",
      "How does virtualization contribute to the functionality of distributed systems?",
      "Explain the role of hypervisor.",
      "What is process migration?",
      "Explain advantages and limitations of virtualization.",
      "Explain distributed operating system as a single coherent system.",
      "Write short notes on: virtualization, hypervisor, migration, network OS vs distributed OS.",
      "Why do distributed systems use virtualization?",
      "Explain different attacks that can target distributed systems and how they can be mitigated.",
      "Explain types of threats and attacks in distributed systems.",
      "Explain public key cryptography.",
      "Explain security management in distributed systems.",
      "Explain access control matrix.",
      "Explain secure naming.",
      "Explain denial of service in distributed systems.",
      "Explain passive and active attacks.",
      "Write short notes on: public key cryptography, security management, denial of service, access control.",
      "Differentiate passive and active attacks.",
      "Explain election algorithms in distributed systems.",
      "Explain bully algorithm.",
      "Explain ring algorithm.",
      "What is the role of coordinator in distributed systems?",
      "Explain different approaches of electing a coordinator.",
      "Compare bully and ring election algorithms.",
      "Explain leader election with suitable example.",
      "Write short notes on: bully algorithm, ring algorithm, coordinator, leader election.",
      "When is leader election necessary?",
      "Why do distributed systems need a coordinator?",
    ],
    programming: [
      "Draw block diagram of RPC operation and explain step-by-step flow.",
      "Draw and explain distributed system architecture diagram.",
      "Explain Berkeley algorithm with step-by-step synchronization example involving 5 nodes.",
      "Explain Lamport timestamp event ordering with example trace of 3 processes.",
      "Draw two-phase commit protocol diagram with coordinator and 3 participants showing all phases.",
      "Draw RPC architecture showing client stub, server stub, and registry.",
      "Create comparison table of CORBA vs RMI.",
      "Explain bully algorithm with election example among 5 processes where P3 fails.",
      "Draw replication consistency model diagram comparing strict vs sequential vs eventual consistency.",
      "Explain ring algorithm step by step when a new coordinator must be elected.",
      "Draw layered architecture diagram of a distributed system with middleware layer.",
      "Explain how NTP synchronizes clocks between client and server with example.",
    ],
    mcqs: [
      {q:"A major feature of distributed system is:",o:["Single processor only","Resource sharing among multiple nodes","No communication","No failures"],a:1},
      {q:"A distributed system generally aims at:",o:["Isolation only","Sharing resources and coordination","Removing scalability","Disabling transparency"],a:1},
      {q:"The capability of system to adapt to increased service load is called:",o:["Capacity","Tolerance","Scalability","Robustness"],a:2},
      {q:"Fault tolerance means:",o:["System never fails","Ability to continue operation in presence of faults","Avoid all bugs","Restart system after shutdown"],a:1},
      {q:"Distributed system nodes usually communicate through:",o:["Network","Paper messages","No medium","Local CPU cache only"],a:0},
      {q:"The part that facilitates communication among distributed applications is:",o:["Protocol","Client","Kernel","Middleware"],a:3},
      {q:"In client-server model, the server machine usually:",o:["Requests service","Processes client requests","Acts only as backup","Avoids communication"],a:1},
      {q:"A system in which nodes act as both clients and servers is:",o:["Centralized","Peer-to-peer","Layered only","Mainframe"],a:1},
      {q:"Separation of concerns is strongly related to:",o:["Layered architecture","Denial of service","Cache memory","Socket only"],a:0},
      {q:"Middleware provides:",o:["Only hardware driver","Uniform communication environment","Only local storage","Only process scheduler"],a:1},
      {q:"An example of persistent asynchronous communication is:",o:["Video streaming","Instant message","RPC","Email"],a:3},
      {q:"The primary goal of RPC is:",o:["Make a function call within same process","Let a program execute a function on remote machine as if local","Boost single-thread app only","Replace HTTP"],a:1},
      {q:"In distributed systems, IPC facility commonly provides:",o:["Receive and send message","Compile and debug message","Store and render layout","Map and encrypt file"],a:0},
      {q:"Persistent communication means the message:",o:["Disappears instantly if receiver inactive","Survives until delivered","Stays only in RAM for microseconds","Is never stored"],a:1},
      {q:"Synchronous communication generally means:",o:["Sender and receiver coordinate in time","Receiver never exists","No waiting possible","Only one process runs"],a:0},
      {q:"Processes on remote systems are identified by:",o:["Host ID only","Host name and identifier","Identifier only","Process color"],a:1},
      {q:"Another name for attributed-based name service is:",o:["Domain service","Name service","Directory service","Mention service"],a:2},
      {q:"LDAP stands for:",o:["Local Directory Access Protocol","Layered Directory Access Point","Logical Directory Allocation Protocol","Lightweight Directory Access Protocol"],a:3},
      {q:"In large-scale mobile entity tracking, forwarding pointers are used for:",o:["Naming support","Tracking movement","Cache deletion","Thread creation"],a:1},
      {q:"Name resolution is the process of:",o:["Compiling names","Mapping names to addresses/identifiers","Creating threads","Detecting malware"],a:1},
      {q:"Full form of NTP is:",o:["Network Time Protocol","New Time Protocol","New Timestamp Protocol","Network Timestamp Protocol"],a:0},
      {q:"In distributed systems, a logical clock is associated with:",o:["Each instruction","Each process","Each register","None"],a:1},
      {q:"Which node acts as master to synchronize clocks in Berkeley algorithm?",o:["Any fastest node","Random node","A designated master node","Lowest IP node always"],a:2},
      {q:"Berkeley is a:",o:["Coordinator election algorithm only","Clock synchronization algorithm","Name resolution protocol","Attack detection algorithm"],a:1},
      {q:"Logical clocks mainly help with:",o:["Absolute real time display","Ordering events","Faster graphics","Encryption"],a:1},
      {q:"In which consistency model are all writes immediately visible to all processes?",o:["Weak","Causal","Sequential","Strict"],a:3},
      {q:"Replicas are used mainly to:",o:["Improve access time and availability","Increase errors","Remove communication","Reduce naming"],a:0},
      {q:"Eventual consistency means:",o:["Replicas never match","Replicas become consistent after some time if no new updates","Updates are lost","All writes are instant everywhere"],a:1},
      {q:"Sequential consistency means operations appear:",o:["In some sequential order respecting each process order","In random order","Only locally","Always instant globally"],a:0},
      {q:"In RPC, the program on client side for each remote procedure is called:",o:["Stub","Identifier","Name","Process identifier"],a:0},
      {q:"Packaging parameters into message is called:",o:["Parameter passing","Argument passing","Parameter selection","Parameter marshalling"],a:3},
      {q:"All related objects moved and left to server upon invocation is:",o:["Call by value","Call by visit","Call by move","Call by reference"],a:2},
      {q:"RMI mainly gives:",o:["Local file system","Local-style procedure call over network","Only clock sync","Only security"],a:1},
      {q:"A stub in RPC acts as:",o:["Proxy for remote procedure/object interaction","Cache line","Kernel scheduler","Database server"],a:0},
      {q:"If failure arises, selection of a new transaction coordinator may be possible using:",o:["Bully algorithm","Ring algorithm","Both bully and ring algorithms","Berkeley algorithm"],a:2},
      {q:"In a two-phase commit, first phase is typically:",o:["Rollback","Prepare/vote","Restart","Broadcast result only"],a:1},
      {q:"Distributed commit is mainly concerned with:",o:["Keeping transaction atomic across nodes","Drawing interfaces","Name resolution","Encryption only"],a:0},
      {q:"Coordinator in transaction processing:",o:["Runs local GUI","Manages commit decision flow","Only stores backups","Only assigns IP address"],a:1},
      {q:"A system that keeps running without affecting performance after faults exhibits:",o:["Union","Portable","Scalability","Robust/Fault tolerant"],a:3},
      {q:"To improve performance, many distributed systems combine:",o:["Checkpoints with recovery only","Checkpointing with message logging","Checkpointing with distributed commit","No logging"],a:1},
      {q:"Fault containment and fault isolation are requirements of:",o:["Fault tolerance","Naming","Replication only","Virtualization"],a:0},
      {q:"Software that helps server virtualization is:",o:["Hypervisor","Firewall","Compiler","Text editor"],a:0},
      {q:"One advantage of virtualization is:",o:["Run on single OS / efficient consolidation","No resource sharing","Fixed infrastructure cost rise","No scalability"],a:0},
      {q:"A distributed operating system aims to appear as:",o:["Disconnected machines","Single coherent system","Isolated CPUs only","One hard disk"],a:1},
      {q:"Migration in distributed systems generally refers to:",o:["Changing wallpaper","Moving process/data/service from one node to another","Deleting names","Compiling remotely"],a:1},
      {q:"Which of the following is a passive attack?",o:["Masquerade","Modification of message","Replay attack","Traffic analysis"],a:3},
      {q:"Denial of Service attack may be described as:",o:["Database upgrade","Overwhelming a node with traffic","URL rewriting","Normal authentication"],a:1},
      {q:"Public key cryptography is used for:",o:["Secure communication/authentication","Layout design","Replication only","Thread scheduling"],a:0},
      {q:"Security management in distributed systems is concerned with:",o:["Protection, access control, authentication","Only graphics","Only naming","Only checkpointing"],a:0},
      {q:"If failure arises, coordinator selection can use:",o:["Bully only","Ring only","Both bully and ring algorithms","Berkeley only"],a:2},
      {q:"Coordinator is needed for:",o:["Commit/election/control activities","Only graphics","Only local memory","Only sockets"],a:0},
      {q:"Ring algorithm is a:",o:["Leader election technique","Clock sync technique","Replication model","Encryption system"],a:0},
      {q:"Bully algorithm selects coordinator based generally on:",o:["Process priority/ID comparison","Font size","IP color","Cache size only"],a:0},
    ],
  },

  "Applied Economics": {
    code: "CAEC353",
    color: "#FFE66D",
    emoji: "📊",
    chapters: ["Ch1: Micro & Macroeconomics","Ch2: Demand, Supply & Elasticity","Ch3: Consumer Behavior & Utility","Ch4: Theory of Production","Ch5: Cost & Revenue Analysis","Ch6: Market Structures","Ch7: Money & Banking","Ch8: National Income","Ch9: Inflation","Ch10: International Trade & BOP"],
    priority: ["Ch2: Demand, Supply & Elasticity","Ch3: Consumer Behavior & Utility","Ch5: Cost & Revenue Analysis","Ch6: Market Structures","Ch8: National Income","Ch7: Money & Banking","Ch9: Inflation"],
    theory: [
      "Define microeconomics. Point out the issues of microeconomics.",
      "Explain the goals of macroeconomics.",
      "Distinguish between microeconomics and macroeconomics.",
      "Explain the nature and scope of economics.",
      "Why is the study of economics useful to BCA students?",
      "Explain macroeconomics with its subject matters.",
      "Write short notes on: microeconomics, macroeconomics, economic activities, normative and positive economics.",
      "Classify given economic problems into micro and macro issues.",
      "Explain individual behavior vs aggregate behavior with examples.",
      "Define demand. Explain its determinants.",
      "Define supply. Explain its determinants.",
      "Explain the concept of price elasticity of demand.",
      "Explain point method of elasticity measurement.",
      "Explain income elasticity of demand.",
      "Explain cross elasticity of demand.",
      "Distinguish among price elasticity, income elasticity and cross elasticity.",
      "Explain why elasticity may be positive, negative, zero, unitary, greater than one, or less than one.",
      "Explain the law of demand.",
      "Explain the law of supply.",
      "Explain the law of diminishing marginal utility with numerical example.",
      "Explain ordinal utility analysis.",
      "Explain cardinal utility analysis.",
      "Explain the concept and properties of indifference curve.",
      "Explain consumer equilibrium under cardinal utility approach.",
      "Explain consumer equilibrium under indifference curve analysis.",
      "Explain substitution effect and income effect.",
      "Explain the assumptions of indifference curve analysis.",
      "Explain the relationship between total utility and marginal utility.",
      "Why does a consumer reach equilibrium when MUx/Px = MUy/Py?",
      "From given TU schedule, derive MU.",
      "Explain production function.",
      "Explain short-run and long-run production.",
      "Explain laws of returns.",
      "Explain law of variable proportions.",
      "Explain returns to scale.",
      "Explain isoquants and their properties.",
      "Explain MRTS.",
      "What are isoquants? Why do they slope downward?",
      "Explain producer's equilibrium.",
      "Explain the role of factors of production.",
      "Explain total fixed cost, total variable cost and total cost.",
      "Explain average fixed cost, average variable cost and average total cost.",
      "Explain marginal cost.",
      "Explain the relationship between AC and MC.",
      "Explain the relationship between AR and MR.",
      "Explain short-run cost curves.",
      "Explain long-run average cost curve.",
      "Derive long-run marginal cost curve.",
      "Explain why AVC and AC are U-shaped.",
      "Explain total, average and marginal revenue.",
      "Explain perfect competition and its features.",
      "Explain monopoly and its features.",
      "Explain oligopoly and its features.",
      "Explain short-run equilibrium of firm under perfect competition.",
      "Explain long-run equilibrium of firm under perfect competition.",
      "Explain monopoly equilibrium in the short run.",
      "Explain monopoly equilibrium in the long run.",
      "Explain why MR lies below AR in imperfect competition.",
      "Explain price and output determination under monopoly.",
      "Differentiate between perfect competition and monopoly.",
      "Explain interdependence in oligopoly.",
      "Explain the functions of money in modern-day economy.",
      "Explain primary and secondary functions of money.",
      "Explain central bank and its functions.",
      "Explain monetary policy and its goals.",
      "Explain commercial bank and its functions.",
      "Distinguish between central bank and commercial bank.",
      "Write short notes on: central bank, monetary policy, inflation, credit control.",
      "Define money. Explain price stability as goal of monetary policy.",
      "What is national income?",
      "Explain concepts of GDPmp, GNPmp, NNPmp, NNPfc and NI.",
      "Explain expenditure method of national income.",
      "Explain income method of national income.",
      "Explain product/final product/value-added method.",
      "How can national income be measured by product method?",
      "Explain market price and factor cost.",
      "Explain domestic product and national product.",
      "Explain depreciation and net factor income from abroad.",
      "Distinguish between GDP and GNP.",
      "Distinguish between gross and net concepts.",
      "Explain why intermediate goods are not included in national income.",
      "What is inflation?",
      "Explain causes of inflation.",
      "Explain effects of inflation.",
      "Explain adverse effects of high inflation considering current global economic situation.",
      "Explain types of inflation.",
      "Explain how inflation reduces purchasing power.",
      "Explain measures to control inflation.",
      "Write short notes on creeping, walking and galloping inflation.",
      "Distinguish inflation from deflation.",
      "Explain balance of payments.",
      "Explain favorable balance of trade.",
      "Explain imports and exports.",
      "Explain relation between export and import.",
      "Explain international trade in open economy.",
      "Explain current account and capital account briefly.",
      "Write short notes on: imports, exports, balance of trade, balance of payments.",
      "When is balance of trade favorable?",
    ],
    programming: [
      "Calculate price elasticity of demand: price rises from Rs.10 to Rs.12, quantity falls from 100 to 80 units.",
      "Calculate price elasticity: price falls from Rs.50 to Rs.40, quantity rises from 200 to 250 units.",
      "Calculate income elasticity: income rises from Rs.5000 to Rs.6000, demand rises from 50 to 60 units.",
      "Calculate cross elasticity: price of tea rises from Rs.20 to Rs.25, demand for coffee rises from 40 to 50 units. Are they substitutes or complements?",
      "From TU table: Output 1-6 with TU = 10,18,24,28,30,30. Compute MU and find consumer equilibrium.",
      "Given MUx=20, MUy=15, Px=5, Py=3. Is consumer in equilibrium? If not, what should be done?",
      "From cost table: Output 0-5, TFC=100. TVC: 0,60,100,130,170,220. Compute TC, AFC, AVC, ATC, MC.",
      "Compute GDPmp given: C=500, I=200, G=150, X=100, M=80.",
      "Compute NNPfc given: GDPmp=800, Depreciation=50, NFIA=30, Net Indirect Tax=70.",
      "Compute NI by income method: Wages=400, Rent=100, Interest=50, Profit=150, Mixed income=100.",
      "Draw TC, TFC, TVC curves from given data and explain their shapes.",
      "Draw AFC, AVC, ATC, MC curves and explain why MC cuts ATC at minimum.",
      "Draw perfect competition firm equilibrium (short-run): MR=MC condition diagram.",
      "Draw monopoly equilibrium diagram: AR, MR, AC, MC curves, show profit area.",
      "From demand schedule: P=10,8,6,4,2 and Q=100,200,300,400,500. Calculate TR and MR for each level.",
      "Verify consumer equilibrium: MUx/Px = MUy/Py with given data.",
    ],
    mcqs: [
      {q:"Microeconomics deals with:",o:["National income","Individual economic behavior","Inflation only","Foreign trade only"],a:1},
      {q:"Macroeconomics mainly studies:",o:["One consumer","One firm","Economy as a whole","One market only"],a:2},
      {q:"One goal of monetary policy is:",o:["Price stability","Destroy output","Reduce all employment","Remove production"],a:0},
      {q:"Inflation means:",o:["Fall in general price level","Rise in overall price level","Fall in output","Rise in imports only"],a:1},
      {q:"Economics is concerned with:",o:["Unlimited wants and scarce resources","Only politics","Only history","Only banking"],a:0},
      {q:"If price rises and quantity demanded falls, the elasticity considered is:",o:["Income elasticity","Price elasticity","Cross elasticity","Supply elasticity"],a:1},
      {q:"Cross elasticity is positive for:",o:["Complementary goods","Substitute goods","Inferior goods","Neutral goods"],a:1},
      {q:"Goods are complementary when cross elasticity is:",o:["Positive","Negative","Zero","One"],a:1},
      {q:"Demand curve usually slopes:",o:["Upward","Downward","Vertical","Horizontal always"],a:1},
      {q:"Supply has generally a:",o:["Negative relation with price","Positive relation with price","No relation with price","Fixed relation only"],a:1},
      {q:"In ordinal utility analysis, consumer behavior is based on:",o:["Exact measurement of utility","Ranking of preferences","No preferences","Money supply"],a:1},
      {q:"Indifference curve slopes downward because:",o:["Both goods are bad","Consumer gives up one good to get another","Income falls","Price rises"],a:1},
      {q:"Indifference curves cannot intersect because:",o:["Of consumer inconsistency","Of price instability","Of inflation","Of monopoly"],a:0},
      {q:"Marginal utility means:",o:["Extra satisfaction from additional unit","Total satisfaction","Loss of all utility","Price of product"],a:0},
      {q:"Consumer equilibrium under utility approach occurs when:",o:["MU = 0 always","MUx/Px = MUy/Py","Px = Py only","Income = 0"],a:1},
      {q:"Isoquants represent:",o:["Equal satisfaction","Equal output","Equal price","Equal revenue"],a:1},
      {q:"Downward sloping straight-line isoquants exhibit:",o:["Increasing MRTS","Decreasing MRTS","Constant MRTS","Zero MRTS"],a:2},
      {q:"Law of variable proportions operates in:",o:["Long run","Short run","Foreign sector","Public sector only"],a:1},
      {q:"MRTS means:",o:["Money Rate Transfer System","Marginal Rate of Technical Substitution","Market Rate of Total Supply","Marginal Revenue Total System"],a:1},
      {q:"Production function shows relation between:",o:["Cost and profit","Inputs and output","Demand and supply","Saving and investment"],a:1},
      {q:"Marginal cost is the change in:",o:["Total output","Total cost due to one-unit change in output","Total revenue","Fixed cost"],a:1},
      {q:"AFC curve continuously:",o:["Rises","Falls","Remains constant","Becomes vertical"],a:1},
      {q:"MC cuts AC at:",o:["Maximum of AC","Minimum of AC","Zero point","No point"],a:1},
      {q:"Average revenue equals:",o:["TR × Q","TR / Q","TC / Q","MR / TR"],a:1},
      {q:"In perfect competition, AR is:",o:["Downward sloping","Upward sloping","Horizontal","Vertical"],a:2},
      {q:"A firm in perfect competition maximizes profit when:",o:["TR = TC","TC > TR","MR = MC","AR = MC only"],a:2},
      {q:"A feature of monopoly market is:",o:["Many sellers","Only one seller","Homogeneous products from many firms","Free entry and exit"],a:1},
      {q:"Oligopoly is characterized by:",o:["One seller","Many sellers","Few sellers","No close substitutes"],a:2},
      {q:"In imperfect competition, MR is:",o:["Above AR","Equal to AR always","Below AR","Unrelated to AR"],a:2},
      {q:"Monopoly equilibrium generally occurs where:",o:["MR = MC","AR = AC","TR = 0","MC = AC"],a:0},
      {q:"A function of Central Bank is:",o:["Issue of new currencies","Issue of monetary policy","Regulate commercial banks","All of these"],a:3},
      {q:"One goal of monetary policy is to:",o:["Achieve price stability","Abolish money","Remove all banks","Eliminate imports"],a:0},
      {q:"Inflation reduces:",o:["Price level","Purchasing power of money","Total output always","All income equally"],a:1},
      {q:"Money performs:",o:["Medium of exchange","Measure of value","Store of value","All of these"],a:3},
      {q:"Central bank is also called:",o:["Apex bank","Retail bank","Rural bank only","Branch bank"],a:0},
      {q:"National income at constant prices is called:",o:["Money income","Real income","Domestic income","Market income"],a:1},
      {q:"Open economy refers to economy having:",o:["Economic relation with outside world","No government sector","No foreign sector","No trade"],a:0},
      {q:"GDP measured at market price includes:",o:["Only factor income","Net indirect taxes","Only subsidies","Only exports"],a:1},
      {q:"Intermediate goods are excluded to avoid:",o:["Double counting","Inflation","Unemployment","Recession"],a:0},
      {q:"Inflation means:",o:["Increase in general price level","Decrease in price level","Increase in productivity only","Fall in money supply always"],a:0},
      {q:"Inflation causes:",o:["Rise in purchasing power","Fall in purchasing power of money","Fall in all prices","No economic effect"],a:1},
      {q:"One objective of monetary policy is to control:",o:["Inflation","All imports","Agriculture only","Population"],a:0},
      {q:"Favorable balance of trade means:",o:["Export > Import","Import > Export","Export = Import always","No trade"],a:0},
      {q:"Net exports are:",o:["X + M","X - M","M - X","C + I"],a:1},
      {q:"Imports are:",o:["Goods sold abroad","Goods bought from abroad","Domestic goods only","Money transferred abroad only"],a:1},
      {q:"Domestic product at factor cost is related to market price by:",o:["Adding net indirect tax","Subtracting net indirect tax","Multiplying depreciation","Dividing by exports"],a:1},
      {q:"In an open economy model:",o:["There is no foreign sector","There is foreign trade","There is no government","Only households exist"],a:1},
    ],
  },

  "Advanced Java": {
    code: "CACS354",
    color: "#A8E6CF",
    emoji: "☕",
    chapters: ["Ch1: Event Handling","Ch2: Swing & AWT","Ch3: Layout Managers","Ch4: JavaBeans","Ch5: JDBC","Ch6: Servlet","Ch7: JSP","Ch8: Session Tracking & Cookies","Ch9: RMI","Ch10: CORBA","Ch11: Java 2D Graphics"],
    priority: ["Ch1: Event Handling","Ch2: Swing & AWT","Ch5: JDBC","Ch6: Servlet","Ch7: JSP","Ch8: Session Tracking & Cookies","Ch9: RMI"],
    theory: [
      "Explain event handling model in Java in detail.",
      "What is event? Explain with proper example.",
      "Explain different event listener interfaces provided by Java.",
      "Explain KeyEvent with proper example.",
      "Explain MouseEvent and MouseListener.",
      "What are adapter classes? What is the benefit of using adapter classes in Java while creating events in GUI programs?",
      "What are the classes that act as a connection point between event sources and event listeners?",
      "What is the getSource() method in event handling?",
      "Which WindowListener method is invoked when the window goes from minimized to normal?",
      "Write short notes on: event adapters, KeyEvent, MouseEvent, WindowEvent.",
      "Why do we use Swing while creating GUI applications in Java?",
      "Explain the components of the event handling model in Java.",
      "Why do we need top-level containers like JFrame to write Java GUI programs?",
      "Explain how to display two-dimensional objects in Java Swing.",
      "Explain TextField and TextArea components of Java Swing.",
      "What is JComponent? Why is it considered the abstract foundation class for Swing components?",
      "What is JPanel? Explain its use in GUI applications.",
      "Explain the use of layout managers in GUI programming.",
      "What is a window event? List and explain WindowListener methods.",
      "Explain how GUI displays images using Java.",
      "What is the use of layout managers in GUI applications?",
      "Explain FlowLayout with proper example.",
      "Explain GridLayout with proper example.",
      "Explain BoxLayout with proper example.",
      "Which layout managers can have rows and columns with variable sizes?",
      "Differentiate between FlowLayout, GridLayout, and BoxLayout.",
      "Explain how layout managers control component arrangement in Java.",
      "What is layout manager? Why is it important in GUI programming?",
      "Explain the preferred component size concept in FlowLayout.",
      "Write short notes on layout managers.",
      "What are bound and constrained properties in JavaBeans?",
      "Explain different types of properties in JavaBeans.",
      "What is introspection in JavaBeans?",
      "How is introspection used to determine bean properties and behavior?",
      "What is object serialization in JavaBeans?",
      "Explain the advantages of JavaBeans.",
      "Explain simple property design pattern in JavaBeans.",
      "Explain bound property with example.",
      "Explain constrained property with example.",
      "Explain JavaBeans architecture briefly.",
      "What is the use of ResultSet in JDBC?",
      "Explain types of ResultSet in JDBC.",
      "How do you execute SQL statements using JDBC? Explain with example.",
      "Explain JDBC architecture.",
      "Explain Statement, PreparedStatement, and ResultSet.",
      "What are RowSet, JdbcRowSet, WebRowSet, CachedRowSet, FilteredRowSet?",
      "Which interface is primarily used to execute SQL statements in JDBC?",
      "Explain different JDBC drivers.",
      "Which driver is most flexible since it requires no code installed on client machine?",
      "Explain database connectivity through ResultSet object.",
      "Explain executeQuery() and executeUpdate().",
      "Write short notes on: ResultSet, PreparedStatement, JDBC drivers, RowSet.",
      "What is Servlet? Explain its life cycle.",
      "Explain different methods of HttpServlet.",
      "What is ServletConfig?",
      "Which object is used to obtain initialization parameters in a servlet?",
      "Explain servlet container and servlet mapping in web.xml.",
      "What is the role of servlet in web application?",
      "Explain request dispatching in servlet.",
      "Explain RequestDispatcher.forward().",
      "Explain how servlet handles client requests.",
      "Differentiate between GET and POST in servlet context.",
      "What is the main method of a servlet? Is it automatically executed?",
      "Write short notes on: servlet life cycle, web.xml, servlet mapping, request dispatcher.",
      "What is JSP? Explain with example.",
      "What is use of JSP? Explain.",
      "What are directives in JSP?",
      "What are declarations in JSP?",
      "What are scriptlets in JSP?",
      "Explain expression tag in JSP.",
      "Differentiate between scriptlets and declarations.",
      "Explain JSP life cycle.",
      "Explain how JSP pages are converted to servlet before execution.",
      "Explain include directive and include action.",
      "Explain methods to include a file in JSP.",
      "Write short notes on: JSP directives, JSP declarations, JSP scriptlets, JSP expressions.",
      "How is the session of users achieved in Java web applications?",
      "What are the methods of session tracking?",
      "Explain HttpSession interface for handling session.",
      "What are cookies? Explain their use in servlet/JSP applications.",
      "Explain different methods used for handling cookies in Java.",
      "What are the default session tracking mechanisms used by JSP pages?",
      "Differentiate cookies and URL rewriting.",
      "Explain hidden form fields as session tracking technique.",
      "Explain SSL sessions in session tracking.",
      "Explain how HttpSession handles user sessions.",
      "What is RMI? Explain in detail.",
      "Explain RMI architecture in Java.",
      "What is stub and skeleton? Explain.",
      "Differentiate between CORBA and RMI.",
      "Explain marshalling and unmarshalling of arguments in RMI.",
      "Explain transport layer, remote reference layer, and application layer in RMI.",
      "What layer of RMI supports invocation semantics?",
      "What is RMIRegistry? Explain its use.",
      "Explain how remote method invocation is achieved in Java.",
      "Explain parameter marshalling with example.",
      "Write short notes on: RMI registry, stub, skeleton, remote reference layer.",
      "What is CORBA?",
      "Differentiate between CORBA and RMI.",
      "Explain architecture of CORBA briefly.",
      "Explain use cases of CORBA.",
      "Compare CORBA with Java RMI in distributed application development.",
      "Explain the use of Graphics2D class in Java.",
      "How do we display two-dimensional objects in Java?",
      "Explain pixel coordinate usage in Graphics2D.",
    ],
    programming: [
      "Write a Java GUI program demonstrating event handling using ActionListener.",
      "Write a Java program to handle mouse events.",
      "Write a Java program to handle keyboard events.",
      "Create a GUI with a button and show event handling on click.",
      "Create a program using WindowListener.",
      "Create a GUI application with JFrame, JPanel, JLabel, JTextField, and JButton.",
      "Create a GUI program that finds the sum and difference of two integers.",
      "Create a GUI program that identifies smaller and greater numbers between two inputs.",
      "Create a GUI to display an image.",
      "Write a Java GUI program using layout manager.",
      "Write a program using FlowLayout.",
      "Write a program using GridLayout.",
      "Write a program using BoxLayout.",
      "Create a form using any suitable layout manager.",
      "Create a calculator-style GUI using layout managers.",
      "Write a simple JavaBean with getter and setter methods.",
      "Create a JavaBean showing bound property behavior.",
      "Write a JavaBean with boolean property methods.",
      "Demonstrate serialization of a JavaBean.",
      "Write a program to insert data into a database using JDBC.",
      "Write a program to retrieve records using ResultSet.",
      "Write a program using PreparedStatement.",
      "Write a program to create a table and insert data into it.",
      "Develop a database application to insert and display college/shop data.",
      "Write a program that takes customer information and stores it in database.",
      "Write a servlet program that computes sum, difference, or greatest number from input values.",
      "Write a servlet that reads user input from HTML form and displays result.",
      "Write a servlet that forwards request to another page.",
      "Create a servlet-based greeting/login validation app.",
      "Write a servlet that computes factorial from form input.",
      "Create a JSP page that verifies user credentials and shows greeting message.",
      "Create a JSP page that computes and displays factorial.",
      "Create a JSP page that computes greatest number among three numbers.",
      "Create a JSP page using declaration, scriptlet, and expression.",
      "Create a JSP page including another file.",
      "Write a servlet program using cookies.",
      "Write a servlet/JSP program using HttpSession.",
      "Write a program showing URL rewriting.",
      "Write a program using hidden form fields for session tracking.",
      "Create session-based login and greeting program.",
      "Write client and server program using RMI to display greatest among three numbers.",
      "Write RMI program to find product of two numbers.",
      "Write RMI application to sell a single item after discount.",
      "Write RMI program to compute sum or greatest number.",
      "Build simple RMI registry-based remote method call demo.",
      "Write a program to draw 2D objects in Java.",
      "Write a program to display shapes and images using Swing.",
    ],
    mcqs: [
      {q:"Event handling in Java is mainly based on:",o:["Inheritance only","Delegation event model","Database model","Socket model"],a:1},
      {q:"The method that returns the object that generated the event is:",o:["getAction()","getSource()","getEvent()","getCommand()"],a:1},
      {q:"Classes that link listeners and sources are called:",o:["Handlers","Adapters","Beans","Sockets"],a:1},
      {q:"KeyEntered is a method of:",o:["MouseListener","KeyListener","WindowListener","ActionListener"],a:1},
      {q:"Benefit of adapter classes is:",o:["They force all methods always","They provide default implementation of listener methods","They create database connection","They compile JSP"],a:1},
      {q:"The abstract foundation class for Swing components is:",o:["JContainer","JWindow","JComponent","JPanel"],a:2},
      {q:"JPanel is used to:",o:["Create SQL query","Organize and arrange components","Run servlet","Manage cookies"],a:1},
      {q:"Which is not a Swing component?",o:["JLabel","JPanel","Servlet","JScrollBar"],a:2},
      {q:"JScrollBar provides:",o:["Session tracking","Scrolling functionality","SQL execution","Event adaptation"],a:1},
      {q:"Swing is preferred because:",o:["It has richer GUI components","It removes OOP","It replaces JDBC","It is used only for server code"],a:0},
      {q:"A layout manager that places components left to right is:",o:["GridLayout","FlowLayout","BorderLayout","BoxLayout only"],a:1},
      {q:"Layout manager that can arrange rows and columns is:",o:["GridLayout","FlowLayout","CardLayout","NullLayout"],a:0},
      {q:"Layout managers are mainly used to:",o:["Manage database","Arrange components in container","Run servlet","Parse XML"],a:1},
      {q:"FlowLayout uses:",o:["Preferred sizes of components","Database rows","JSP tags","RMI registry"],a:0},
      {q:"A bean property that supports a range of values is often:",o:["Simple","Bound","Constrained","Indexed"],a:2},
      {q:"In JavaBeans, PropertyChangeEvent is associated with:",o:["Serialization","Bound properties","JDBC","Servlet"],a:1},
      {q:"The process by which a builder determines bean properties is called:",o:["Introspection","Customization","Persistence","Compilation"],a:0},
      {q:"A simple boolean bean getter is generally:",o:["getBoolean()","isPropertyName()","fetchProperty()","booleanGet()"],a:1},
      {q:"JavaBeans mainly promote:",o:["Reusable software components","Web deployment only","SQL query design","Session tracking only"],a:0},
      {q:"In JDBC, insert/update/delete are commonly executed with:",o:["executeQuery()","executeUpdate()","executeSelect()","executeFetch()"],a:1},
      {q:"SQL SELECT is generally executed with:",o:["executeUpdate()","executeQuery()","executeStatement()","createStatement() only"],a:1},
      {q:"Interface primarily used to execute SQL statements is:",o:["DriverManager","Statement","ResultSet","RowSet"],a:1},
      {q:"JdbcRowSet is a type of:",o:["Layout manager","RowSet","Servlet","Tag library"],a:1},
      {q:"JDBC driver that is pure Java and flexible on client side is:",o:["Type 1","Type 2","Type 3","Type 4"],a:3},
      {q:"Which object is used to get initialization parameters in servlet?",o:["ServletRequest","HttpServletRequest","HttpServletResponse","ServletConfig"],a:3},
      {q:"web.xml in servlet-based app is used to:",o:["Configure servlet container and mappings","Define database schema","Write JavaScript","Store sessions directly"],a:0},
      {q:"Method used to forward request to another JSP/page:",o:["response.forward()","RequestDispatcher.forward()","jsp:forward() only","redirect.forward()"],a:1},
      {q:"Main method in servlet:",o:["Is automatically executed","Exists but is not executed automatically like standard Java app","Is mandatory for servlet","Replaces doGet"],a:1},
      {q:"Servlet life cycle includes:",o:["init, service, destroy","load, test, run","create, compile, execute","start, stop only"],a:0},
      {q:"Every JSP file is converted to:",o:["Java class only","Servlet before execution","HTML file","Applet"],a:1},
      {q:"JSP declaration tag is:",o:["<% %>","<%= %>","<%! %>","<%@ %>"],a:2},
      {q:"JSP expression tag is:",o:["<% %>","<%= %>","<%! %>","<%@ %>"],a:1},
      {q:"JSP scriptlet tag is:",o:["<%! %>","<%@ %>","<% %>","<%= %>"],a:2},
      {q:"JSP directive tag is:",o:["<%! %>","<%@ %>","<% %>","<%= %>"],a:1},
      {q:"A default session tracking mechanism in JSP is:",o:["Cookies","URL rewriting","Hidden form fields","SSL sessions"],a:0},
      {q:"Which is not an attribute of cookie?",o:["Value","Domain","Max-Age","Min-Age"],a:3},
      {q:"HttpSession provides an interface for:",o:["Handling sessions","SQL query execution","Layout management","Event adaptation"],a:0},
      {q:"Which method is often used for session tracking when cookies are disabled?",o:["URL rewriting","SQL tracking","RMI session","FlowLayout"],a:0},
      {q:"Cookies are mainly used to:",o:["Store small client-side state data","Compile JSP","Create database","Manage layout"],a:0},
      {q:"Layer of RMI that defines invocation semantics is:",o:["Transport layer","Remote reference layer","Application layer","Stub compiler layer"],a:1},
      {q:"In RMI architecture, component redirecting method calls to remote object is:",o:["Applet","Stub and skeleton layer","Servlet","JDBC driver"],a:1},
      {q:"When a method is invoked on remote object, local proxy serving for it is called:",o:["Skeleton","Stub","Remote reference","Registry"],a:1},
      {q:"Class employed for generating RMI registry is:",o:["LocateRegistry","RegistryMaker","RMIServer","RemoteLocator"],a:0},
      {q:"Which exception is thrown when a remote method invocation fails?",o:["RemoteException","ClassNotFoundException","NullPointerException","IndexOutOfBoundsException"],a:0},
      {q:"CORBA is mainly related to:",o:["Distributed object communication","GUI design","SQL execution","JSP compilation"],a:0},
      {q:"RMI differs from CORBA because RMI is more:",o:["Java-specific","Language-neutral","Database-oriented","GUI-based"],a:0},
      {q:"CORBA is often preferred for:",o:["Cross-language distributed systems","Only JavaBeans","Only Swing apps","Only servlets"],a:0},
      {q:"Graphics2D methods generally use:",o:["String coordinates","Integer pixel coordinates","Only floating coordinates","No coordinates"],a:1},
      {q:"Java 2D API is used for:",o:["Drawing shapes and graphics","Session tracking","SQL connection","Remote invocation"],a:0},
    ],
  },

  "Network Programming": {
    code: "CACS355",
    color: "#C084FC",
    emoji: "🔌",
    chapters: ["Ch1: Intro to Network Programming","Ch2: Internet Addresses","Ch3: URLs and URIs","Ch4: HTTP","Ch5: URL Connections","Ch6: Socket for Clients","Ch7: Socket for Servers","Ch8: Secure Socket","Ch9: Nonblocking I/O","Ch10: UDP","Ch11: IP Multicast","Ch12: RMI"],
    priority: ["Ch6: Socket for Clients","Ch7: Socket for Servers","Ch2: Internet Addresses","Ch3: URLs and URIs","Ch4: HTTP","Ch10: UDP","Ch8: Secure Socket"],
    theory: [
      "Explain the architecture of client-server application model with the help of a block diagram.",
      "Discuss the features of network programming.",
      "Explain the scope of utilization of network programming.",
      "What are the features of Java for network programming? Explain.",
      "Define client-server software model.",
      "Explain the design considerations of network applications.",
      "Write notes on client and server applications.",
      "Explain the client-server model with suitable example.",
      "Explain the strengths and weaknesses of Java as a network programming language.",
      "What is InetAddress class used for?",
      "How can you create an object of InetAddress class?",
      "Explain the getter methods of InetAddress class.",
      "Discuss the address types with suitable examples.",
      "How can you test the reachability of a node in the network?",
      "Differentiate between Inet4Address and Inet6Address.",
      "What is NetworkInterface class used for?",
      "Discuss the factory methods of NetworkInterface class.",
      "Discuss getter methods of NetworkInterface class.",
      "Describe any five InetAddress object methods to find IP address types.",
      "Explain IPv4 socket address structure and IPv6 socket address structure.",
      "Differentiate getter methods and factory methods of InetAddress class with examples.",
      "What is DNS? Discuss its role in resolving domain names.",
      "Explain URL and Relative URL.",
      "Explain methods to create URL object and relative URL object.",
      "Explain the parts of URL.",
      "Discuss methods to read all pieces of a URL.",
      "Explain URI class.",
      "Differentiate URI class and URL class.",
      "Discuss the parts of URI with methods to read all those parts.",
      "What is absolute and relative URI?",
      "How can you resolve relative URI? Explain with methods.",
      "Why should we encode a URL?",
      "Discuss URLEncoder and URLDecoder classes.",
      "What do you understand by a proxy?",
      "Explain the use of Proxy class and ProxySelector class.",
      "Explain the considerations for communication with server through GET method.",
      "Explain the use of Authenticator class and PasswordAuthentication class.",
      "Differentiate between URL, URI and URN with suitable examples.",
      "How can you resolve relative path of a website using URI? Explain with code.",
      "Explain HTTP protocol.",
      "Explain the use of Keep-Alive header value with the help of system properties.",
      "Explain all HTTP methods with example of use.",
      "What is request body in HTTP?",
      "What is a cookie?",
      "Explain various cookie attributes to control cookies.",
      "Explain CookieHandler, CookieManager, CookiePolicy and CookieStore classes.",
      "Describe the purpose and use of HTTP response codes with examples.",
      "Explain how Keep-Alive improves HTTP communication.",
      "List all HTTP methods and explain any three.",
      "Explain the use of URLConnection class.",
      "Mention the basic steps to communicate using URLConnection class.",
      "How can you read data from URL using URLConnection?",
      "Explain methods to retrieve HTTP header fields.",
      "Explain the concept of web caching in Java.",
      "What classes are involved in web caching?",
      "Explain the seven protected instance fields and their getter and setter methods.",
      "How can you instantiate HttpURLConnection class?",
      "Explain request methods of HttpURLConnection.",
      "Describe the process of opening a URL connection and reading data from server.",
      "Explain security considerations of URLConnection.",
      "How can you retrieve all headers from an HTTP response?",
      "What is a socket? Explain.",
      "Explain constructors of Socket class.",
      "How can you read from and write to socket? Explain with code snippets.",
      "Explain SocketAddress class.",
      "Explain various socket options.",
      "How to check if a socket is open or closed?",
      "How can you select local interface for socket to connect from?",
      "Explain the functions of socket.",
      "Explain configuration options of TCP client socket.",
      "What is port? Create a simple port scanner program.",
      "What is a client socket option?",
      "How do you pick a local interface to connect from?",
      "How to get information about a socket?",
      "Explain socket information like address, port, local address, local port.",
      "What is socket programming? How are sockets used in connection-oriented client-server technique?",
      "What is ServerSocket?",
      "Explain the basic lifecycle of a server program.",
      "What is a multithreaded server?",
      "Explain how to create a multithreaded server.",
      "How to read from client socket and write to client socket from server side?",
      "How to construct server socket with and without binding?",
      "Explain different constructors of ServerSocket.",
      "How to get information of a ServerSocket?",
      "Explain various ServerSocket options.",
      "Explain server socket options with examples.",
      "Explain a multithreaded TCP client-server application.",
      "Create a multi-user chat server that relays messages to users.",
      "Explain socket bind(), listen(), accept() in server-side programming.",
      "What do you mean by secure socket? Explain.",
      "Explain secure communication.",
      "Explain the process to create secure client socket.",
      "Explain the process to create secure server socket.",
      "Explain session management in secure socket communication.",
      "What is SSL? Write its four sub-protocols.",
      "Explain methods to create secure client socket.",
      "Explain methods to create secure server socket.",
      "How does SSL socket ensure secure communication in network applications?",
      "Explain mechanisms used to manage sessions within SSL socket.",
      "Explain client mode and server mode in secure socket.",
      "Explain cipher suites in SSL.",
      "Explain trust store and key store basics.",
      "What do you mean by non-blocking I/O?",
      "Explain NIO with block diagram and program.",
      "Differentiate between blocking and non-blocking I/O.",
      "Explain ByteBuffer class.",
      "Explain Channel class.",
      "What is the mechanism to handle buffer and channel in Java NIO?",
      "What do you mean by readiness selection?",
      "Explain role of Selector class and SelectionKey class.",
      "What are the core components of Java NIO? Explain any two.",
      "Explain the role of a buffer in handling data streams.",
      "Compare and contrast ways of initializing a buffer in Java.",
      "What are the various types of buffers available in Java?",
      "Explain the process of duplicating and slicing a byte buffer.",
      "How does non-blocking I/O differ from non-blocking UDP service?",
      "Explain the concept of UDP communication and datagram.",
      "How to create UDP client and UDP server communication?",
      "Explain the lifecycle steps of UDP client-server communication.",
      "How to send and receive datagram packet from datagram socket?",
      "Explain various UDP socket options.",
      "Explain DatagramPacket class.",
      "Explain DatagramSocket class.",
      "Explain socket options in UDP.",
      "List differences between TCP and UDP.",
      "Explain lack of flow control with UDP.",
      "What collaboration exists between DatagramPacket and DatagramSocket classes?",
      "Explain connectionless packet delivery service.",
      "What do you mean by IP multicasting?",
      "Explain multicast address and multicast group.",
      "How to establish a multicast server and multicast client?",
      "Define multicast group and explain process of working with multicast sockets.",
      "Explain clients, servers, routers and routing in multicast communication.",
      "What do you mean by RMI?",
      "Explain RMI architecture with block diagram.",
      "What are the steps to create client and server program using RMI?",
      "Explain working of RMI for client and server with visual diagram.",
      "Explain application of RMI.",
      "Explain data flow in RMI architecture.",
      "Write short notes on RMI server, stub, registry and remote interface.",
    ],
    programming: [
      "Write a Java program to demonstrate simple client-server communication.",
      "Write a simple TCP-based client-server communication program.",
      "Create a basic socket-based example showing message exchange between client and server.",
      "Program to display host name and IP address using InetAddress.",
      "Program to test reachability using isReachable().",
      "Program to identify loopback, multicast, site-local, link-local address.",
      "Program to display all network interfaces.",
      "Program to display interface name, display name, IP and MAC address.",
      "Program to identify IPv4 / IPv6 address.",
      "Program to show IP and MAC address of a system and check whether IP is IPv4 or IPv6.",
      "Program to split/display all parts of a URL.",
      "Program to demonstrate URL encoding using URLEncoder.",
      "Program to demonstrate URL decoding using URLDecoder.",
      "Program to resolve relative URI from base URI.",
      "Program to access server through GET request.",
      "Program showing Authenticator usage.",
      "Program to display encoded form of a search query.",
      "Program to show handling of cookies using CookieManager.",
      "Program to add cookies to CookieStore and display all cookies.",
      "Program demonstrating GET/POST via HTTP.",
      "Program to read HTTP response headers.",
      "Program to open URLConnection and read page content.",
      "Program to read response headers using URLConnection.",
      "Program to retrieve specific header field.",
      "Program to configure URLConnection properties.",
      "Program using HttpURLConnection and request methods.",
      "Program to download remote content using URLConnection.",
      "Program to read header using header-specific methods.",
      "Program to create a client socket and connect to server.",
      "Program to read from socket input stream.",
      "Program to write to socket output stream.",
      "Program to check socket open/closed state.",
      "Program to print remote address, remote port, local address, local port.",
      "Program to scan ports for a given host.",
      "Program to bind client socket to local interface.",
      "Program to create a simple server using ServerSocket.",
      "Program to accept one client and send reply.",
      "Program to read client message and send response.",
      "Program to create multithreaded server.",
      "Program to build a chat server for multiple clients.",
      "Program to implement daytime server.",
      "Program to create secure client socket using SSLSocket.",
      "Program to create secure server socket using SSLServerSocket.",
      "Program to list supported cipher suites.",
      "Program to enable selected cipher suites.",
      "Program to demonstrate session information in SSL connection.",
      "Program to demonstrate non-blocking client-server communication using NIO.",
      "Program using ByteBuffer.",
      "Program using Selector and SelectionKey.",
      "Program to show buffer flip, clear, rewind operations.",
      "Program to demonstrate slice and duplicate of ByteBuffer.",
      "Program to send a datagram using DatagramSocket.",
      "Program to receive a datagram packet.",
      "UDP echo client-server program.",
      "UDP client-server communication lifecycle program.",
      "Program to scan local UDP ports from 1024 onwards.",
      "Program to convert/send message using UDP.",
      "Program to create multicast sender.",
      "Program to create multicast receiver.",
      "Program to join multicast group.",
      "Program to leave multicast group.",
      "Program to send a group message using multicast.",
      "Simple RMI remote interface program.",
      "RMI server program implementation.",
      "RMI client program.",
      "Program to bind remote object in registry.",
      "Program to invoke remote method from client.",
      "Area calculation using RMI.",
    ],
    mcqs: [
      {q:"Network programming mainly deals with:",o:["Image processing","Communication over network","File printing","Graphics drawing"],a:1},
      {q:"In client-server model, the client:",o:["Provides service","Requests service","Stores only logs","Manages network cables"],a:1},
      {q:"Java networking classes mainly belong to:",o:["java.io","java.net","java.awt","java.lang"],a:1},
      {q:"A server generally:",o:["Initiates all user input","Waits for client requests","Only works offline","Has no port number"],a:1},
      {q:"Which is a feature of network programming?",o:["Scalability","No communication","No protocol","No data sharing"],a:0},
      {q:"InetAddress is used to represent:",o:["File path","IP address and host","Socket only","URI only"],a:1},
      {q:"Which method creates InetAddress for a hostname?",o:["getHost()","getByName()","createIP()","getLocal()"],a:1},
      {q:"Which method returns textual IP address?",o:["getHostAddress()","getAddressName()","getIPText()","getValue()"],a:0},
      {q:"127.0.0.1 is:",o:["Multicast","Loopback","Public DNS","Broadcast"],a:1},
      {q:"IPv6 address size is:",o:["16 bits","32 bits","64 bits","128 bits"],a:3},
      {q:"URL stands for:",o:["Uniform Resource Locator","Universal Resource Locator","Unified Resource Link","Uniform Routing Locator"],a:0},
      {q:"URI is:",o:["Narrower than URL","Broader than URL","Same as socket","A port number"],a:1},
      {q:"Which class is mainly used for parsing and resolving identifiers?",o:["Socket","URI","Proxy","ServerSocket"],a:1},
      {q:"Spaces in URL encoding are usually represented by:",o:["_","+","-",":"],a:1},
      {q:"Which class helps provide credentials automatically?",o:["PasswordReader","Authenticator","ProxySelector","URLDecoder"],a:1},
      {q:"HTTP stands for:",o:["Hyper Text Transfer Protocol","High Transfer Text Protocol","Hyper Terminal Transfer Process","Host Transfer Text Process"],a:0},
      {q:"Which HTTP method is commonly used to retrieve data?",o:["POST","GET","DELETE","PUT"],a:1},
      {q:"Keep-Alive is used to:",o:["Close connection early","Keep connection reusable","Encrypt cookies","Change port number"],a:1},
      {q:"Cookies are used to store:",o:["Only images","State/session information","Only sockets","Only IP class"],a:1},
      {q:"Which class manages cookies in Java?",o:["CookieManager","CookieBuffer","HttpCookieStoreOnly","CookieThread"],a:0},
      {q:"URLConnection is used to:",o:["Create local file only","Communicate with resource referred by URL","Create threads","Bind server socket"],a:1},
      {q:"Which class is returned for HTTP URLs?",o:["DatagramSocket","HttpURLConnection","Proxy","URI"],a:1},
      {q:"Which method gets all headers as a map?",o:["getHeaderFields()","getHeadersOnly()","getHTTPMap()","getMetaFields()"],a:0},
      {q:"Which HTTP request method sends data to server most commonly?",o:["HEAD","TRACE","POST","OPTIONS"],a:2},
      {q:"Web cache is mainly used to:",o:["Slow down access","Store repeated resources for faster access","Delete cookies","Encrypt sockets"],a:1},
      {q:"A socket is an endpoint of:",o:["Image editing","Network communication","Memory allocation","Compilation"],a:1},
      {q:"Which class represents client-side TCP socket in Java?",o:["ServerSocket","Socket","DatagramPacket","URLConnection"],a:1},
      {q:"Which method checks whether socket is closed?",o:["isDone()","isClosed()","isFinished()","isStopped()"],a:1},
      {q:"The combination of IP address and port is represented by:",o:["SocketAddress","URI","Proxy","Selector"],a:0},
      {q:"A port scanner mainly checks:",o:["Open ports","URL path","Cookies","Java version"],a:0},
      {q:"ServerSocket is mainly used to:",o:["Send UDP datagrams","Listen for client connections","Parse URI","Decode URL"],a:1},
      {q:"Which method waits for a client connection?",o:["connect()","accept()","bindOnly()","join()"],a:1},
      {q:"A multithreaded server is used to:",o:["Handle one client only","Handle multiple clients concurrently","Avoid sockets","Work only with UDP"],a:1},
      {q:"Which method binds a server socket to a port?",o:["bind()","resolve()","select()","attach()"],a:0},
      {q:"listen() conceptually means:",o:["Reading URL","Waiting for incoming connections","Closing output stream","Hashing password"],a:1},
      {q:"Secure sockets in Java are mainly based on:",o:["UDP only","SSL/TLS","RMI registry only","HTTP cache"],a:1},
      {q:"Which class is used for secure client connection?",o:["Socket","SSLSocket","DatagramSocket","URL"],a:1},
      {q:"Which class is used for secure server connection?",o:["SSLServerSocket","SecureURL","SocketFactoryOnly","Authenticator"],a:0},
      {q:"SSL session management helps in:",o:["Image compression","Reusing security parameters","Removing IP address","Disabling encryption"],a:1},
      {q:"Cipher suites define:",o:["Buffer size","Encryption/authentication algorithms","Port number","URI parts"],a:1},
      {q:"NIO stands for:",o:["New Internet Output","Non-blocking I/O / New I/O","Network Internal Operation","Native Interface Output"],a:1},
      {q:"Which class stores data in NIO?",o:["Socket","ByteBuffer","URI","CookieStore"],a:1},
      {q:"Which class performs readiness selection?",o:["ProxySelector","Selector","Authenticator","URLConnection"],a:1},
      {q:"In non-blocking mode, a program:",o:["Always waits until operation completes","Can continue without waiting fully","Cannot use buffers","Only works with RMI"],a:1},
      {q:"SelectionKey represents:",o:["URL key","Registration information for selectable channel","Encryption key only","Port status"],a:1},
      {q:"UDP is a:",o:["Connection-oriented reliable protocol","Connectionless protocol","File format","Browser API"],a:1},
      {q:"Which class represents a UDP packet in Java?",o:["Socket","DatagramPacket","ServerSocket","URI"],a:1},
      {q:"Which class sends/receives UDP packets?",o:["DatagramSocket","URLConnection","Proxy","CookieManager"],a:0},
      {q:"UDP generally provides:",o:["Guaranteed delivery","No connection setup","Stream-based communication","SSL session"],a:1},
      {q:"Compared to TCP, UDP is usually:",o:["Slower and connection-oriented","Faster and connectionless","Stateful only","Used only for files"],a:1},
      {q:"IP multicast is used to send data to:",o:["One host only","All hosts on internet","A group of hosts","No host"],a:2},
      {q:"A multicast address identifies:",o:["File location","Group destination","Java package","Local variable"],a:1},
      {q:"Which socket is commonly associated with multicast communication?",o:["MulticastSocket","ServerSocket","Socket","SSLServerSocket"],a:0},
      {q:"Joining a multicast group allows a host to:",o:["Receive packets sent to group","Create URL only","Bind TCP stream only","Disable datagram"],a:0},
      {q:"Multicasting is more efficient than repeated unicast when:",o:["Same data must go to many receivers","Only one receiver exists","Using RMI registry","Decoding URL"],a:0},
      {q:"RMI stands for:",o:["Remote Method Invocation","Runtime Method Integration","Remote Module Interface","Random Method Invocation"],a:0},
      {q:"In RMI, the client invokes:",o:["Only local file methods","Methods of remote object","Cookie manager methods only","URL decoder only"],a:1},
      {q:"Which component stores/binds remote objects by name?",o:["ProxySelector","Registry","ByteBuffer","DatagramSocket"],a:1},
      {q:"A remote interface in RMI:",o:["Defines methods available remotely","Stores datagrams","Parses URL","Binds cookies"],a:0},
      {q:"RMI is mainly used for:",o:["Object-based distributed communication","Image editing","URL caching","HTML rendering"],a:0},
    ],
  },
};


// ─── QUESTION WEIGHT ENGINE ──────────────────────────────────────────────────
function getQuestionWeight(text, type, subject) {
  const data = SUBJECTS[subject];
  const isPriority = data?.priority.some(p => {
    const chName = p.split(":")[1]?.trim()?.toLowerCase() || "";
    return chName && (typeof text === "string" ? text : text.q || "").toLowerCase().includes(chName.split(" ")[0] || "");
  });
  let base = type === "programming" ? 3 : type === "mcq" ? 1 : 2;
  const textLower = (typeof text === "string" ? text : text.q || "").toLowerCase();
  const longKw = ["explain","discuss","describe","differentiate","compare","architecture","lifecycle","algorithm","protocol"];
  const shortKw = ["write short notes","define","list","what is","which","write a program","develop an app"];
  if (longKw.some(k => textLower.startsWith(k))) base = type === "theory" ? 3 : base;
  if (shortKw.some(k => textLower.startsWith(k)) && type === "theory") base = 1;
  if (isPriority) base = Math.min(base + 1, 4);
  return base;
}

// Time per question in minutes based on weight
function getQuestionTime(weight) {
  return { 1: 8, 2: 15, 3: 25, 4: 35 }[weight] || 15;
}

// ─── BUZZER HOOK ──────────────────────────────────────────────────────────────
function useBuzzer() {
  return (times = 3) => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      let t = ctx.currentTime;
      for (let i = 0; i < times; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value = 880; osc.type = "square";
        gain.gain.setValueAtTime(0.3, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        osc.start(t); osc.stop(t + 0.3);
        t += 0.4;
      }
    } catch(e) {}
  };
}

// ─── QUESTION TIMER COMPONENT ────────────────────────────────────────────────
function QuestionTimer({ minutes, questionKey }) {
  const [secsLeft, setSecsLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const [expired, setExpired] = useState(false);
  const buzz = useBuzzer();
  const intervalRef = useRef(null);

  useEffect(() => {
    setSecsLeft(minutes * 60);
    setRunning(false);
    setExpired(false);
  }, [questionKey, minutes]);

  useEffect(() => {
    if (running && secsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecsLeft(s => {
          if (s <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            setExpired(true);
            buzz(3);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, questionKey]);

  const mins = Math.floor(secsLeft / 60);
  const secs = secsLeft % 60;
  const pct = (secsLeft / (minutes * 60)) * 100;
  const isWarning = pct < 30, isCritical = pct < 10;

  return (
    <div style={{
      display:"inline-flex", alignItems:"center", gap:6,
      background: expired?"#FEF2F2":isCritical?"#FFF1F0":isWarning?"#FFFBEB":"#F0FDF4",
      border:`1px solid ${expired?"#FCA5A5":isCritical?"#FCA5A5":isWarning?"#FCD34D":"#86EFAC"}`,
      borderRadius:8, padding:"4px 10px", fontSize:"0.78rem", fontWeight:700,
      color: expired?"#DC2626":isCritical?"#DC2626":isWarning?"#D97706":"#15803D",
      animation: expired||isCritical?"pulse 1s ease infinite":"none",
    }}>
      <span>{expired?"⏰ TIME UP!":`⏱ ${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`}</span>
      {!running && !expired && <button onClick={()=>setRunning(true)} style={{background:"transparent",border:"none",cursor:"pointer",color:"inherit",fontSize:"0.72rem",fontWeight:800,padding:"0 2px"}}>▶</button>}
      {running && <button onClick={()=>{setRunning(false);clearInterval(intervalRef.current);}} style={{background:"transparent",border:"none",cursor:"pointer",color:"inherit",fontSize:"0.72rem",fontWeight:800,padding:"0 2px"}}>⏸</button>}
      {(running||expired) && <button onClick={()=>{clearInterval(intervalRef.current);setSecsLeft(minutes*60);setRunning(false);setExpired(false);}} style={{background:"transparent",border:"none",cursor:"pointer",color:"inherit",fontSize:"0.72rem",padding:"0 2px"}}>↺</button>}
    </div>
  );
}

// Weight badge component
function WeightBadge({ weight }) {
  const map = {
    1:{label:"Easy·1pt",  bg:"#F0FDF4",border:"#86EFAC",text:"#15803D"},
    2:{label:"Medium·2pt",bg:"#EFF6FF",border:"#93C5FD",text:"#1D4ED8"},
    3:{label:"Hard·3pt",  bg:"#FFF7ED",border:"#FDB982",text:"#C2410C"},
    4:{label:"★ Key·4pt", bg:"#FFF0F3",border:"#FDA4AF",text:"#BE123C"},
  };
  const c = map[weight] || map[2];
  return (
    <span style={{background:c.bg,border:`1px solid ${c.border}`,color:c.text,padding:"2px 8px",borderRadius:6,fontSize:"0.65rem",fontWeight:700,whiteSpace:"nowrap",flexShrink:0}}>
      {c.label}
    </span>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [tab, setTab] = useState("theory");
  const [completed, setCompleted] = useState(() => {
    try { return JSON.parse(localStorage.getItem("bca_completed") || "{}"); }
    catch { return {}; }
  });
  const [testState, setTestState] = useState(null);
  const [showQuitModal, setShowQuitModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [openMcq, setOpenMcq] = useState(null);
  const [searchQ, setSearchQ] = useState("");
  const [sortByWeight, setSortByWeight] = useState(false);
  const buzz = useBuzzer();

  useEffect(() => {
    try { localStorage.setItem("bca_completed", JSON.stringify(completed)); } catch {}
  }, [completed]);

  const toggleDone = (subject, type, idx) => {
    const key = `${subject}||${type}||${idx}`;
    setCompleted(prev => ({ ...prev, [key]: !prev[key] }));
  };
  const isDone = (subject, type, idx) => !!completed[`${subject}||${type}||${idx}`];

  const startTest = (subject) => {
    const qs = [...SUBJECTS[subject].mcqs].sort(() => Math.random() - 0.5);
    setTestState({ qs, cur: 0, answers: {}, subject, done: false, finalScore: 0 });
    setScreen("test");
  };

  const handleAnswer = (idx) => {
    if (!testState) return;
    setTestState(prev => ({ ...prev, answers: { ...prev.answers, [prev.cur]: idx } }));
  };

  const goTo = (idx) => setTestState(prev => ({ ...prev, cur: idx }));

  const submitTest = () => {
    if (!testState) return;
    let score = 0;
    testState.qs.forEach((q, i) => { if (testState.answers[i] === q.a) score++; });
    setTestState(prev => ({ ...prev, done: true, finalScore: score }));
  };

  const getFilteredQuestions = (type) => {
    const data = SUBJECTS[selectedSubject];
    let qs = type === "theory" ? data.theory.map((q,i)=>({q,i}))
            : type === "programming" ? data.programming.map((q,i)=>({q,i}))
            : data.mcqs.map((q,i)=>({q,i}));
    if (searchQ.trim()) {
      const sq = searchQ.toLowerCase();
      qs = qs.filter(({q}) => (typeof q === "string" ? q : q.q||"").toLowerCase().includes(sq));
    }
    if (sortByWeight) {
      qs = [...qs].sort((a,b) => getQuestionWeight(b.q,type,selectedSubject) - getQuestionWeight(a.q,type,selectedSubject));
    }
    return qs;
  };

  const getProgress = (subject) => {
    const data = SUBJECTS[subject];
    const total = data.theory.length + data.programming.length;
    let done = 0;
    data.theory.forEach((_,i) => { if (isDone(subject,"theory",i)) done++; });
    data.programming.forEach((_,i) => { if (isDone(subject,"programming",i)) done++; });
    return { done, total, pct: total ? Math.round((done/total)*100) : 0 };
  };

  // ── TEST SCREEN ─────────────────────────────────────────────────────────────
  if (screen === "test" && testState) {
    const { qs, cur, answers, subject, done, finalScore } = testState;
    const data = SUBJECTS[subject];
    const color = data?.color || "#4361EE";

    if (done) {
      const total = qs.length;
      const pct = Math.round((finalScore / total) * 100);
      const skipped = total - Object.keys(answers).length;
      const wrong = Object.keys(answers).filter(i => answers[i] !== qs[i]?.a).length;
      const grade = pct>=80?"🔥 Excellent!":pct>=60?"💪 Good Job!":pct>=40?"📚 Keep Studying":"😅 More Practice";
      return (
        <div style={S.app}>
          <div style={S.testWrap}>
            <div style={S.resultCard}>
              <div style={{fontSize:"3rem",marginBottom:8}}>{pct>=80?"🏆":pct>=60?"🎯":pct>=40?"📖":"💡"}</div>
              <h2 style={{color:"#1C1E2E",margin:"0 0 4px",fontSize:"1.4rem"}}>{subject}</h2>
              <div style={{color:"#6B7280",fontSize:"0.85rem",marginBottom:16}}>MCQ Test Complete</div>
              <div style={S.bigScore}>{finalScore}<span style={{fontSize:"1.5rem",color:"#9CA3AF"}}>/{total}</span></div>
              <div style={{...S.gradeTag,background:pct>=80?"#D1FAE5":pct>=60?"#DBEAFE":pct>=40?"#FEF3C7":"#FEE2E2",
                color:pct>=80?"#065F46":pct>=60?"#1E40AF":pct>=40?"#92400E":"#991B1B"}}>{grade} · {pct}%</div>
              <div style={{display:"flex",gap:12,justifyContent:"center",marginBottom:24,flexWrap:"wrap"}}>
                {[{n:finalScore,label:"CORRECT",bg:"#F0FDF4",border:"#86EFAC",c:"#15803D"},{n:wrong,label:"WRONG",bg:"#FEF2F2",border:"#FCA5A5",c:"#DC2626"},{n:skipped,label:"SKIPPED",bg:"#F5F6FA",border:"#E4E7F2",c:"#9CA3AF"}].map(({n,label,bg,border,c})=>(
                  <div key={label} style={{background:bg,border:`1px solid ${border}`,borderRadius:10,padding:"10px 20px",textAlign:"center"}}>
                    <div style={{fontWeight:900,fontSize:"1.5rem",color:c}}>{n}</div>
                    <div style={{fontSize:"0.7rem",color:"#6B7280",fontWeight:600}}>{label}</div>
                  </div>
                ))}
              </div>
              <div style={S.reviewList}>
                {qs.map((q,i) => {
                  const ua = answers[i];
                  const skippedQ = ua === undefined;
                  const ok = !skippedQ && ua === q.a;
                  return (
                    <div key={i} style={{...S.reviewItem,borderLeft:`3px solid ${skippedQ?"#D1D5DB":ok?"#22C55E":"#EF4444"}`}}>
                      <div style={{fontSize:"0.82rem",color:"#374151",marginBottom:4,fontWeight:500,lineHeight:1.5}}>{i+1}. {q.q}</div>
                      {skippedQ && <div style={{fontSize:"0.75rem",color:"#9CA3AF",fontWeight:600}}>— Skipped · ✓ {q.o[q.a]}</div>}
                      {!skippedQ && ok && <div style={{fontSize:"0.75rem",color:"#16A34A",fontWeight:600}}>✓ Correct: {q.o[q.a]}</div>}
                      {!skippedQ && !ok && <div style={{fontSize:"0.75rem",color:"#DC2626",fontWeight:600}}>✗ You: {q.o[ua]} → ✓ {q.o[q.a]}</div>}
                    </div>
                  );
                })}
              </div>
              <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap",marginTop:4}}>
                <button style={S.btn} onClick={()=>startTest(subject)}>🔄 Retry</button>
                <button style={{...S.btn,background:"#EEF0FB",color:"#4361EE",boxShadow:"none"}} onClick={()=>setScreen("subject")}>← Subject</button>
                <button style={{...S.btn,background:"#F4F6FB",color:"#6B7280",boxShadow:"none"}} onClick={()=>setScreen("home")}>🏠 Home</button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const q = qs[cur];
    const selAns = answers[cur];
    const answered = Object.keys(answers).length;
    const unanswered = qs.length - answered;

    return (
      <div style={S.app}>
        <div style={{...S.header,padding:"12px 20px"}}>
          <div>
            <div style={{fontWeight:800,color:"#1C1E2E",fontSize:"0.95rem"}}>{data?.emoji} {subject}</div>
            <div style={{color:"#9CA3AF",fontSize:"0.72rem",marginTop:2}}>{answered} answered · {unanswered} remaining</div>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <button style={{...S.backBtn,background:"#FEF2F2",color:"#DC2626",border:"1px solid #FCA5A5"}} onClick={()=>setShowQuitModal(true)}>✕ Quit</button>
            <button style={{...S.btn,padding:"9px 18px",fontSize:"0.85rem"}} onClick={()=>{if(unanswered>0){setShowSubmitModal(true);return;}submitTest();}}>Submit ✓</button>
          </div>
        </div>
        <div style={{height:5,background:"#E4E7F2"}}>
          <div style={{height:"100%",width:`${(answered/qs.length)*100}%`,background:color,transition:"width 0.3s"}}/>
        </div>
        <div style={{display:"flex",flexDirection:"column",maxWidth:720,margin:"0 auto",padding:"16px 16px 100px"}}>
          {/* Palette */}
          <div style={{background:"#fff",border:"1px solid #E4E7F2",borderRadius:14,padding:"14px 16px",marginBottom:16,boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}>
            <div style={{color:"#6B7280",fontSize:"0.72rem",fontWeight:700,marginBottom:10,textTransform:"uppercase",letterSpacing:1}}>Question Palette — click to jump</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
              {qs.map((_,i) => (
                <button key={i} onClick={()=>goTo(i)} style={{
                  width:34,height:34,borderRadius:8,border:"none",cursor:"pointer",fontWeight:700,fontSize:"0.75rem",
                  background:i===cur?color:answers[i]!==undefined?"#22C55E":"#F4F6FB",
                  color:i===cur||answers[i]!==undefined?"#fff":"#6B7280",
                  outline:i===cur?`2px solid ${color}`:"none",outlineOffset:2,transition:"all 0.15s",
                }}>{i+1}</button>
              ))}
            </div>
            <div style={{display:"flex",gap:14,marginTop:10,flexWrap:"wrap"}}>
              {[{bg:color,label:"Current"},{bg:"#22C55E",label:"Answered"},{bg:"#F4F6FB",label:"Not answered"}].map(({bg,label})=>(
                <div key={label} style={{display:"flex",alignItems:"center",gap:5}}>
                  <div style={{width:14,height:14,borderRadius:4,background:bg,border:"1px solid #E4E7F2"}}/>
                  <span style={{fontSize:"0.7rem",color:"#9CA3AF",fontWeight:500}}>{label}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Question */}
          <div style={S.testCard}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
              <span style={{background:"#EEF0FB",color:"#4361EE",padding:"4px 12px",borderRadius:20,fontSize:"0.78rem",fontWeight:700}}>Q {cur+1} / {qs.length}</span>
              {selAns !== undefined
                ? <button onClick={()=>setTestState(prev=>{const a={...prev.answers};delete a[cur];return{...prev,answers:a};})} style={{background:"#FEF2F2",border:"1px solid #FCA5A5",color:"#DC2626",padding:"4px 10px",borderRadius:8,cursor:"pointer",fontSize:"0.75rem",fontWeight:700,fontFamily:"inherit"}}>✕ Clear</button>
                : <span style={{background:"#F5F6FA",color:"#9CA3AF",padding:"4px 10px",borderRadius:8,fontSize:"0.75rem",fontWeight:600}}>Not answered</span>
              }
            </div>
            <div style={S.testQ}>{q.q}</div>
            <div style={S.opts}>
              {q.o.map((opt,idx) => (
                <button key={idx} style={{...S.optBtn,background:selAns===idx?"#EEF0FB":"#F8F9FF",border:selAns===idx?`2px solid ${color}`:"1px solid #E4E7F2",color:selAns===idx?"#1C1E2E":"#374151",fontWeight:selAns===idx?700:400}} onClick={()=>handleAnswer(idx)}>
                  <span style={{...S.optLetter,color:selAns===idx?color:"#9CA3AF"}}>{String.fromCharCode(65+idx)}.</span> {opt}
                </button>
              ))}
            </div>
          </div>
          {/* Nav */}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:16,gap:10}}>
            <button disabled={cur===0} onClick={()=>goTo(cur-1)} style={{...S.btn,background:"#EEF0FB",color:"#4361EE",boxShadow:"none",opacity:cur===0?0.35:1,cursor:cur===0?"default":"pointer",padding:"11px 22px"}}>← Previous</button>
            <button onClick={()=>{setTestState(prev=>{const a={...prev.answers};delete a[cur];return{...prev,answers:a};});if(cur<qs.length-1)goTo(cur+1);}} style={{...S.btn,background:"#FFF7ED",color:"#D97706",boxShadow:"none",border:"1px solid #FDE68A",padding:"11px 22px"}}>Skip →</button>
            {cur<qs.length-1
              ? <button onClick={()=>goTo(cur+1)} style={{...S.btn,padding:"11px 22px"}}>Next →</button>
              : <button onClick={()=>{if(unanswered>0){setShowSubmitModal(true);return;}submitTest();}} style={{...S.btn,background:"#22C55E",padding:"11px 22px",boxShadow:"0 4px 12px rgba(34,197,94,0.3)"}}>Submit All ✓</button>
            }
          </div>
        </div>

        {showQuitModal && (
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",zIndex:999,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
            <div style={{background:"#fff",borderRadius:16,padding:"28px 24px",maxWidth:340,width:"100%",boxShadow:"0 8px 32px rgba(0,0,0,0.18)",textAlign:"center"}}>
              <div style={{fontSize:"2.5rem",marginBottom:10}}>🚪</div>
              <h3 style={{color:"#1C1E2E",margin:"0 0 8px",fontSize:"1.15rem",fontWeight:800}}>Quit the test?</h3>
              <p style={{color:"#6B7280",fontSize:"0.88rem",margin:"0 0 24px",lineHeight:1.6}}>Your progress will be lost.</p>
              <div style={{display:"flex",gap:10}}>
                <button onClick={()=>setShowQuitModal(false)} style={{flex:1,padding:"12px",borderRadius:10,border:"1px solid #E4E7F2",background:"#F4F6FB",color:"#6B7280",fontWeight:700,fontFamily:"inherit",cursor:"pointer",fontSize:"0.9rem"}}>Keep Going</button>
                <button onClick={()=>{setShowQuitModal(false);setScreen("subject");}} style={{flex:1,padding:"12px",borderRadius:10,border:"none",background:"#EF4444",color:"#fff",fontWeight:700,fontFamily:"inherit",cursor:"pointer",fontSize:"0.9rem"}}>Yes, Quit</button>
              </div>
            </div>
          </div>
        )}
        {showSubmitModal && (
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",zIndex:999,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
            <div style={{background:"#fff",borderRadius:16,padding:"28px 24px",maxWidth:340,width:"100%",boxShadow:"0 8px 32px rgba(0,0,0,0.18)",textAlign:"center"}}>
              <div style={{fontSize:"2.5rem",marginBottom:10}}>⚠️</div>
              <h3 style={{color:"#1C1E2E",margin:"0 0 8px",fontSize:"1.15rem",fontWeight:800}}>Submit anyway?</h3>
              <p style={{color:"#6B7280",fontSize:"0.88rem",margin:"0 0 6px",lineHeight:1.6}}><strong style={{color:"#DC2626"}}>{unanswered} unanswered question{unanswered>1?"s":""}</strong> will count as skipped.</p>
              <div style={{display:"flex",gap:10,marginTop:20}}>
                <button onClick={()=>setShowSubmitModal(false)} style={{flex:1,padding:"12px",borderRadius:10,border:"1px solid #E4E7F2",background:"#F4F6FB",color:"#6B7280",fontWeight:700,fontFamily:"inherit",cursor:"pointer",fontSize:"0.9rem"}}>Go Back</button>
                <button onClick={()=>{setShowSubmitModal(false);submitTest();}} style={{flex:1,padding:"12px",borderRadius:10,border:"none",background:"#22C55E",color:"#fff",fontWeight:700,fontFamily:"inherit",cursor:"pointer",fontSize:"0.9rem"}}>Submit ✓</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── SUBJECT SCREEN ──────────────────────────────────────────────────────────
  if (screen === "subject" && selectedSubject) {
    const data = SUBJECTS[selectedSubject];
    const prog = getProgress(selectedSubject);
    const filteredQ = getFilteredQuestions(tab);

    return (
      <div style={S.app}>
        <div style={S.topBar}>
          <button style={S.backBtn} onClick={()=>setScreen("home")}>← Home</button>
          <div style={{display:"flex",alignItems:"center",gap:10,flex:1}}>
            <span style={{fontSize:"1.8rem"}}>{data.emoji}</span>
            <div>
              <div style={{fontWeight:800,fontSize:"1.05rem",color:"#1C1E2E"}}>{selectedSubject}</div>
              <div style={{color:"#9CA3AF",fontSize:"0.7rem"}}>{data.code} · {data.theory.length+data.programming.length+data.mcqs.length} questions total</div>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div style={S.progSection}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
            <span style={{color:"#6B7280",fontSize:"0.8rem",fontWeight:600}}>Your Progress</span>
            <span style={{color:data.color,fontSize:"0.8rem",fontWeight:700}}>{prog.done}/{prog.total} done ({prog.pct}%)</span>
          </div>
          <div style={{height:8,background:"#E4E7F2",borderRadius:4}}>
            <div style={{height:"100%",width:`${prog.pct}%`,background:data.color,borderRadius:4,transition:"width 0.5s"}}/>
          </div>
        </div>

        {/* Priority chapters */}
        <div style={S.priorityBar}>
          <span style={{color:"#B45309",fontSize:"0.72rem",fontWeight:800,marginRight:6}}>🔴 PRIORITY FIRST:</span>
          {data.priority.map((ch,i)=><span key={i} style={S.priTag}>{ch}</span>)}
        </div>

        {/* Tabs */}
        <div style={S.tabRow}>
          {[{id:"theory",label:`📖 Theory (${data.theory.length})`},{id:"programming",label:`💻 Practical (${data.programming.length})`},{id:"mcq",label:`🧠 MCQ (${data.mcqs.length})`}].map(t=>(
            <button key={t.id} style={{...S.tabBtn,...(tab===t.id?{color:data.color,borderBottom:`3px solid ${data.color}`,background:"#fff"}:{})}}
              onClick={()=>{setTab(t.id);setSearchQ("");setOpenMcq(null);}}>
              {t.label}
            </button>
          ))}
        </div>

        {/* MCQ Tab */}
        {tab==="mcq" ? (
          <div>
            <div style={S.mcqLaunchCard}>
              <div style={{fontSize:"3rem",marginBottom:10}}>🧠</div>
              <h3 style={{color:"#1C1E2E",margin:"0 0 6px",fontSize:"1.2rem"}}>{data.mcqs.length} MCQs Available</h3>
              <p style={{color:"#6B7280",margin:"0 0 24px",fontSize:"0.9rem",lineHeight:1.6}}>Randomized · Free navigation · Submit when ready</p>
              <button style={{...S.btn,background:data.color,color:"#fff",fontSize:"1rem",padding:"14px 44px"}} onClick={()=>startTest(selectedSubject)}>🚀 Start MCQ Test</button>
            </div>
            <div style={{padding:"0 22px"}}>
              <h3 style={{color:"#6B7280",fontSize:"0.85rem",margin:"20px 0 12px",fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>All MCQs — Tap to Reveal Answer</h3>
              {data.mcqs.map((q,i)=>(
                <div key={i} style={{...S.mcqItem,borderLeft:`3px solid ${data.color}`}} onClick={()=>setOpenMcq(openMcq===i?null:i)}>
                  <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                    <span style={S.qBadge}>{i+1}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:"0.88rem",color:"#1C1E2E",fontWeight:500,lineHeight:1.5}}>{q.q}</div>
                      {openMcq===i && (
                        <div style={{marginTop:10,paddingTop:8,borderTop:"1px solid #F0F2FA"}}>
                          {q.o.map((opt,j)=>(
                            <div key={j} style={{padding:"5px 0",fontSize:"0.82rem",color:j===q.a?"#15803D":"#6B7280",fontWeight:j===q.a?700:400,background:j===q.a?"#F0FDF4":"transparent",borderRadius:4,paddingLeft:j===q.a?8:0}}>
                              {j===q.a?"✓ ":""}{String.fromCharCode(65+j)}) {opt}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <span style={{color:"#9CA3AF",fontSize:"0.75rem",flexShrink:0}}>{openMcq===i?"▲":"▼"}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Theory / Programming with weight + timer */
          <div style={{padding:"0 22px"}}>
            <div style={{display:"flex",gap:10,alignItems:"center",marginTop:16,marginBottom:4,flexWrap:"wrap"}}>
              <input placeholder={`Search ${tab} questions...`} value={searchQ} onChange={e=>setSearchQ(e.target.value)}
                style={{...S.searchInput,marginTop:0,marginBottom:0,flex:1,minWidth:200}}/>
              <button onClick={()=>setSortByWeight(!sortByWeight)} style={{
                background:sortByWeight?"#4361EE":"#F4F6FB",color:sortByWeight?"#fff":"#6B7280",
                border:`1px solid ${sortByWeight?"#4361EE":"#E4E7F2"}`,
                padding:"10px 14px",borderRadius:10,cursor:"pointer",fontFamily:"inherit",fontSize:"0.82rem",fontWeight:700,whiteSpace:"nowrap"
              }}>{sortByWeight?"🔥 By Weight":"⚖ Sort by Weight"}</button>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10,marginTop:10}}>
              {[{w:4,label:"★ Key",bg:"#FFF0F3",border:"#FDA4AF",c:"#BE123C"},{w:3,label:"Hard",bg:"#FFF7ED",border:"#FDB982",c:"#C2410C"},{w:2,label:"Medium",bg:"#EFF6FF",border:"#93C5FD",c:"#1D4ED8"},{w:1,label:"Easy",bg:"#F0FDF4",border:"#86EFAC",c:"#15803D"}].map(({w,label,bg,border,c})=>(
                <span key={w} style={{background:bg,border:`1px solid ${border}`,color:c,padding:"2px 8px",borderRadius:6,fontSize:"0.65rem",fontWeight:700}}>{label}</span>
              ))}
              <span style={{color:"#9CA3AF",fontSize:"0.7rem",alignSelf:"center"}}>· Timer buzzes when time is up</span>
            </div>
            <div style={{color:"#9CA3AF",fontSize:"0.75rem",marginBottom:10,fontWeight:500}}>{filteredQ.length} questions · ○ to mark done · ▶ to start timer</div>
            {filteredQ.map(({q,i:realIdx})=>{
              const weight = getQuestionWeight(q, tab, selectedSubject);
              const timeMin = getQuestionTime(weight);
              const done = isDone(selectedSubject, tab, realIdx);
              const qKey = `${selectedSubject}||${tab}||${realIdx}`;
              return (
                <div key={qKey} style={{...S.qCard,opacity:done?0.45:1,borderLeft:`4px solid ${done?"#22C55E":weight===4?"#FB7185":weight===3?"#FB923C":weight===2?"#60A5FA":"#4ADE80"}`,background:done?"#F9FFF9":weight===4?"#FFFBFB":weight===3?"#FFFDF8":"#FFFFFF"}}>
                  <div style={{...S.qNum2,background:weight>=3?"#FFF7ED":"#EEF0FB",color:weight>=3?"#C2410C":"#4361EE"}}>{realIdx+1}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:6,alignItems:"center"}}>
                      <WeightBadge weight={weight}/>
                      {!done && <QuestionTimer minutes={timeMin} questionKey={qKey}/>}
                      {done && <span style={{background:"#D1FAE5",color:"#065F46",padding:"2px 8px",borderRadius:6,fontSize:"0.65rem",fontWeight:700}}>✓ Completed</span>}
                    </div>
                    <div style={S.qTxt}>{q}</div>
                    <div style={{color:"#9CA3AF",fontSize:"0.7rem",marginTop:4,fontWeight:500}}>⏱ Suggested: <strong style={{color:weight>=3?"#C2410C":"#4361EE"}}>{timeMin} min</strong></div>
                  </div>
                  <button style={{...S.checkBtn,background:done?"#22C55E":"transparent",borderColor:done?"#22C55E":"#D1D5DB",color:done?"#fff":"#9CA3AF",flexShrink:0}} onClick={()=>toggleDone(selectedSubject,tab,realIdx)}>
                    {done?"✓":"○"}
                  </button>
                </div>
              );
            })}
            <div style={{height:60}}/>
          </div>
        )}
      </div>
    );
  }

  // ── HOME SCREEN ─────────────────────────────────────────────────────────────
  return (
    <div style={S.app}>
      <div style={S.header}>
        <div>
          <div style={S.logo}>BCA<span style={{color:"#4361EE"}}>prep</span></div>
          <div style={{color:"#9CA3AF",fontSize:"0.72rem",letterSpacing:1,fontWeight:600}}>6TH SEMESTER · TU EXAM 2082</div>
        </div>
      </div>

      <div style={{padding:"16px 20px 6px"}}>
        <div style={{color:"#9CA3AF",fontSize:"0.72rem",letterSpacing:2,textTransform:"uppercase",fontWeight:700}}>Your Subjects</div>
      </div>

      <div style={S.grid}>
        {Object.entries(SUBJECTS).map(([name,data])=>{
          const prog = getProgress(name);
          return (
            <div key={name} style={{...S.card,borderTop:`4px solid ${data.color}`}}>
              <div style={S.cardHead}>
                <span style={{fontSize:"1.9rem"}}>{data.emoji}</span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:800,color:"#1C1E2E",fontSize:"0.97rem",lineHeight:1.3}}>{name}</div>
                  <div style={{color:"#9CA3AF",fontSize:"0.66rem",marginTop:2}}>{data.code}</div>
                </div>
              </div>
              <div style={S.statRow}>
                <span style={S.stat}>{data.theory.length} Theory</span>
                <span style={S.stat}>{data.programming.length} Practical</span>
                <span style={S.stat}>{data.mcqs.length} MCQs</span>
              </div>
              <div style={{marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{color:"#9CA3AF",fontSize:"0.68rem",fontWeight:600}}>Progress</span>
                  <span style={{color:data.color,fontSize:"0.68rem",fontWeight:700}}>{prog.pct}% done</span>
                </div>
                <div style={{height:5,background:"#F0F2FA",borderRadius:3}}>
                  <div style={{height:"100%",width:`${prog.pct}%`,background:data.color,borderRadius:3,transition:"width 0.5s"}}/>
                </div>
              </div>
              <div style={{display:"flex",gap:8}}>
                <button style={{...S.cardBtn,background:data.color,color:"#fff",flex:2,boxShadow:`0 3px 10px ${data.color}44`}}
                  onClick={()=>{setSelectedSubject(name);setTab("theory");setSearchQ("");setSortByWeight(false);setScreen("subject");}}>
                  Study Now →
                </button>
                <button style={{...S.cardBtn,background:"#EEF0FB",color:"#4361EE",flex:1}} onClick={()=>startTest(name)}>MCQ</button>
              </div>
            </div>
          );
        })}
      </div>

      <div style={S.overallProg}>
        <div style={{color:"#1C1E2E",fontSize:"0.9rem",marginBottom:16,fontWeight:800}}>📊 Overall Progress</div>
        {Object.entries(SUBJECTS).map(([name,data])=>{
          const p = getProgress(name);
          return (
            <div key={name} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{color:"#374151",fontSize:"0.8rem",fontWeight:600}}>{data.emoji} {name}</span>
                <span style={{color:data.color,fontSize:"0.8rem",fontWeight:700}}>{p.done}/{p.total}</span>
              </div>
              <div style={{height:5,background:"#F0F2FA",borderRadius:3}}>
                <div style={{height:"100%",width:`${p.pct}%`,background:data.color,borderRadius:3,transition:"width 0.5s"}}/>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{textAlign:"center",color:"#C4C8D8",fontSize:"0.78rem",padding:"20px 20px 60px",fontWeight:500}}>
        BCA 6th Semester · TU 2082 · You got this! 💪
      </div>
    </div>
  );
}

// ─── STYLES — LIGHT THEME ────────────────────────────────────────────────────
const S = {
  app:{minHeight:"100vh",background:"#F4F6FB",color:"#1C1E2E",fontFamily:"'Segoe UI',system-ui,sans-serif",maxWidth:960,margin:"0 auto"},

  header:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 24px",borderBottom:"1px solid #E4E7F2",position:"sticky",top:0,background:"#FFFFFF",zIndex:100,boxShadow:"0 2px 8px rgba(67,97,238,0.06)"},
  logo:{fontSize:"1.75rem",fontWeight:900,color:"#1C1E2E",letterSpacing:"-1px"},


  grid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(285px,1fr))",gap:16,padding:"18px 20px"},
  card:{background:"#FFFFFF",border:"1px solid #E4E7F2",borderRadius:16,padding:"20px",transition:"box-shadow 0.2s",boxShadow:"0 1px 4px rgba(67,97,238,0.06)"},
  cardHead:{display:"flex",gap:12,alignItems:"flex-start",marginBottom:12},
  statRow:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12},
  stat:{background:"#F4F6FB",padding:"4px 10px",borderRadius:6,fontSize:"0.72rem",color:"#6B7280",fontWeight:600,border:"1px solid #E4E7F2"},
  cardBtn:{padding:"10px 14px",borderRadius:10,border:"none",cursor:"pointer",fontWeight:700,fontFamily:"inherit",fontSize:"0.85rem"},
  overallProg:{margin:"4px 20px 24px",background:"#FFFFFF",border:"1px solid #E4E7F2",borderRadius:16,padding:"20px",boxShadow:"0 1px 4px rgba(67,97,238,0.06)"},

  backBtn:{background:"#EEF0FB",border:"none",color:"#4361EE",padding:"8px 16px",borderRadius:9,cursor:"pointer",fontFamily:"inherit",fontSize:"0.83rem",fontWeight:700},

  topBar:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 22px",position:"sticky",top:0,background:"#FFFFFF",zIndex:99,gap:12,borderBottom:"1px solid #E4E7F2",boxShadow:"0 2px 6px rgba(67,97,238,0.06)"},
  progSection:{padding:"14px 22px",borderBottom:"1px solid #E4E7F2",background:"#FFFFFF"},
  priorityBar:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:7,padding:"11px 22px",background:"#FFFBF0",borderBottom:"1px solid #FDE68A"},
  priTag:{background:"#FEF3C7",border:"1px solid #FCD34D",color:"#92400E",padding:"3px 10px",borderRadius:6,fontSize:"0.7rem",fontWeight:700},
  tabRow:{display:"flex",borderBottom:"2px solid #E4E7F2",background:"#FFFFFF",position:"sticky",top:54,zIndex:98},
  tabBtn:{background:"none",border:"none",borderBottom:"3px solid transparent",color:"#9CA3AF",padding:"13px 20px",cursor:"pointer",fontFamily:"inherit",fontSize:"0.87rem",fontWeight:700,transition:"color 0.2s",marginBottom:"-2px"},

  searchInput:{width:"100%",background:"#FFFFFF",border:"2px solid #E4E7F2",color:"#1C1E2E",padding:"11px 16px",borderRadius:11,fontFamily:"inherit",fontSize:"0.9rem",marginBottom:10,marginTop:16,boxSizing:"border-box",outline:"none"},
  qCard:{display:"flex",alignItems:"flex-start",gap:12,background:"#FFFFFF",border:"1px solid #E4E7F2",borderRadius:11,padding:"14px 16px",marginBottom:8,transition:"opacity 0.2s",boxShadow:"0 1px 3px rgba(0,0,0,0.04)"},
  qNum2:{flex:"0 0 30px",width:30,height:30,borderRadius:"50%",background:"#EEF0FB",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.7rem",color:"#4361EE",fontWeight:800},
  qTxt:{flex:1,lineHeight:1.7,fontSize:"0.92rem",color:"#2D3057",fontWeight:400},
  checkBtn:{flex:"0 0 30px",width:30,height:30,borderRadius:"50%",border:"2px solid #D1D5DB",cursor:"pointer",fontSize:"0.9rem",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit",transition:"all 0.2s",background:"transparent"},
  qBadge:{flex:"0 0 26px",width:26,height:26,borderRadius:"50%",background:"#EEF0FB",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.65rem",color:"#4361EE",fontWeight:800},

  mcqSection:{},
  mcqLaunchCard:{background:"#FFFFFF",border:"1px solid #E4E7F2",margin:"20px 22px",borderRadius:16,padding:"36px",textAlign:"center",boxShadow:"0 2px 12px rgba(67,97,238,0.08)"},
  mcqItem:{background:"#FFFFFF",border:"1px solid #E4E7F2",borderRadius:11,padding:"14px 16px",marginBottom:8,cursor:"pointer",boxShadow:"0 1px 3px rgba(0,0,0,0.04)"},

  testWrap:{padding:"24px 20px",maxWidth:660,margin:"0 auto"},
  testCard:{background:"#FFFFFF",border:"1px solid #E4E7F2",borderRadius:18,padding:"30px",boxShadow:"0 4px 20px rgba(67,97,238,0.1)"},
  progBar:{height:6,background:"#EEF0FB",borderRadius:3},
  progFill:{height:"100%",background:"#4361EE",borderRadius:3,transition:"width 0.4s"},
  testQ:{fontSize:"1.05rem",fontWeight:700,marginBottom:22,lineHeight:1.7,color:"#1C1E2E"},
  opts:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:18},
  optBtn:{padding:"14px 16px",borderRadius:12,cursor:"pointer",textAlign:"left",fontSize:"0.86rem",fontFamily:"inherit",lineHeight:1.5,transition:"all 0.15s",fontWeight:500},
  optLetter:{fontWeight:800,marginRight:8,fontSize:"0.82rem"},
  feedback:{textAlign:"center",padding:"13px",borderRadius:11,background:"#F4F6FB",marginBottom:6,fontSize:"0.96rem",fontWeight:700},
  btn:{background:"#4361EE",color:"#FFFFFF",border:"none",padding:"12px 28px",borderRadius:10,cursor:"pointer",fontWeight:700,fontFamily:"inherit",fontSize:"0.92rem",boxShadow:"0 4px 12px rgba(67,97,238,0.25)"},

  resultCard:{background:"#FFFFFF",border:"1px solid #E4E7F2",borderRadius:18,padding:"36px",textAlign:"center",boxShadow:"0 4px 20px rgba(67,97,238,0.1)"},
  bigScore:{fontSize:"4rem",fontWeight:900,color:"#1C1E2E",marginBottom:8},
  gradeTag:{display:"inline-block",padding:"7px 24px",borderRadius:20,fontWeight:800,fontSize:"0.92rem",marginBottom:22},
  reviewList:{textAlign:"left",maxHeight:340,overflowY:"auto",marginBottom:18},
  reviewItem:{padding:"10px 12px",marginBottom:6,background:"#F4F6FB",borderRadius:9},
};

