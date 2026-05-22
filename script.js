    
            function imc() {
            
            let botaoarea = document.getElementById('calculo');

            botaoarea.addEventListener("click", () => {
                
                let item1Tag = document.getElementById('item-1').value;
                 let item2Tag = document.getElementById('item-2').value;


                 let resultadol = document.getElementById('resultado');

                 let area1V = Number(item1Tag);
                 let area2v = Number(item2Tag);

                 let area = area1V * area2v;

                 resultadol.innerHTML= area;
            })

        }

        imc();