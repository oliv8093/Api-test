


// skriv html og javascript så en bruger kan skrive navnet på en fodboldtklub, og trykke søg. brug   fetchJSONData(myTeam); hvor myTeam er det brugeren har skrevet.
//kig på det data resultat i får tilbage og find ud af hvordan i vil vise det i DOMImplementation. i må gerne bruge AI
    let myTeam="AAb";

    function fetchJSONData(myClub) {
            fetch("https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=" + myClub)
                .then((res) => {
                    if (!res.ok) {
                        throw new Error
                            (`HTTP error! Status: ${res.status}`);
                    }
                    return res.json();
                })
                .then((data) => 
                      showData(data)
            )
               
                .catch((error) => 
                       console.error("Unable to fetch data:", error));
        }


        // kalder fetch funktion og henter data for det hold der står i myTeam.
        fetchJSONData(myTeam);

        function showData(myData){
          console.log( myData.teams[0].strDescriptionEN);
           


        }