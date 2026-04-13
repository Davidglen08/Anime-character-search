document.getElementById("find").addEventListener("click", function () {
    var url = "https://dattebayo-api.onrender.com/characters";
    var characterName = document.getElementById("animechar").value;

   fetch(url)
    .then(response => response.json())
    .then(data => {
        console.log(data);

        let found = false;

        data.characters.forEach(characters => {
            if (characters.name.toLowerCase().includes(characterName.toLowerCase())) {
                document.getElementById("name").textContent = characters.name;
                    document.getElementById("debut").textContent =
                        characters.debut?.anime || "Ukjent";
                document.getElementById("sex").textContent = characters.personal.sex || "Ukjent";
                document.getElementById("output").src = characters.images[0];
                 
                found = true;
            }
        });

        if (!found) {
            alert("Fant ikke karakteren");
        }
    })
    });
