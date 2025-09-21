   const search = async () => {
            let countryInput = document.getElementById("country").value.trim();
            if (!countryInput) {
                alert("Please enter a country name");
                return;
            }

            try {
                const response = await fetch(`https://restcountries.com/v3.1/name/${countryInput}?fullText=true`);
                if (!response.ok) {
                    throw new Error("Country not found");
                }

                const data = await response.json();

                // Extract data
                let common = data[0].name.common;
                let official = data[0].name.official;
                let capital = data[0].capital ? data[0].capital[0] : "N/A";
                let region = data[0].region;
                let population = data[0].population.toLocaleString();
                let flag = data[0].flags.png;

                // Currency
                let nationalcurrencies = [];
                for (let curr in data[0].currencies) {
                    nationalcurrencies.push(`${data[0].currencies[curr].name} (${data[0].currencies[curr].symbol})`);
                }

                // Languages
                let nationallanguages = [];
                for (let lang in data[0].languages) {
                    nationallanguages.push(data[0].languages[lang]);
                }

                // Display in card
                document.getElementById("flag").src = flag;
                document.getElementById("name").innerText = common;
                document.getElementById("official").innerText = official;
                document.getElementById("capital").innerText = capital;
                document.getElementById("region").innerText = region;
                document.getElementById("population").innerText = population;
                document.getElementById("currency").innerText = nationalcurrencies.join(", ");
                document.getElementById("languages").innerText = nationallanguages.join(", ");

                document.getElementById("resultCard").style.display = "block";

            } catch (error) {
                alert(error.message);
            }
        };