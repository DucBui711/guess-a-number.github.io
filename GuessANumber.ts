/*

À partir de l'HTML fourni, construire un jeu de "Devine le Nombre".
L'ordinateur choisit un nombre secret entre 1 et 5000. Le joueur utilise
le clavier numérique pour proposer un nombre, et reçoit un indice à chaque tentative.

Le clavier dans le HTML appelle directement handle_input avec le caractère cliqué.
Le bouton OK appelle handle_input() sans paramètre.
C'est donc une seule fonction qui gère tout : les chiffres, le clear, et la validation.

Logique du jeu :

1. Au lancement, générer un nombre secret entre 1 et 5000
   (Math.floor(Math.random() * 5000) + 1) et l'afficher dans la console avec console.log

2. Fonction handle_input (reçoit un paramètre "key" de type string) :

   - Si key est un chiffre ("0" à "9") :
       → Ajouter la valeur à la tentative actuelle et mettre à jour l'affichage

   - Si key vaut "C" :
       → Reset la tentative actuelle

   - Si key vaut "OK" :
       → Indiquer à l'aide de la div "feedback" si le nombre secret est plus petit, plus grand ou s'il a trouvé.

3. Fonction restart (branchée sur le bouton "retry") :
   - Générer un nouveau nombre secret
   - Vider les affichages : display à "_", feedback à "", attempts à ""

*/

let retry_btn:HTMLButtonElement = document.getElementById('retry') as HTMLButtonElement;
let display:HTMLDivElement = document.getElementById("display") as HTMLDivElement;
let feedback:HTMLDivElement = document.getElementById("feedback") as HTMLDivElement;
let attempts:HTMLParagraphElement = document.getElementById("attempts") as HTMLParagraphElement;
let history_guess:HTMLUListElement = document.getElementById("history") as HTMLUListElement
// let display:HTMLDivElement = document.getElementById("display") as HTMLDivElement;

let secret_number: number = Math.floor(Math.random() * 5000) + 1;
let current_input: string = "";
let game_over: boolean = false;
let count:number = 0;

function handle_input(input:string):void{
    
    if(input !== "C" && input != "OK"){
        if(display.textContent == "_"){
            current_input = input;
            display.textContent = current_input;
        } else {
            current_input += input;
            display.textContent = current_input;
        }
    }
    
    if(input === 'C'){
        display.textContent = "_";
    } else if(input === 'OK'){
        
        if(parseInt(display.textContent) < secret_number){
            feedback.textContent = "le nombre secret est plus grand";
            display.textContent = "_";
            count += 1;
            attempts.textContent = `Attemps : ${count}`;
        } else if (parseInt(display.textContent) > secret_number){
            feedback.textContent = "le nombre secret est plus petit";
            display.textContent = "_";
            count += 1;
            attempts.textContent = `Attemps : ${count}`;
        } else if(parseInt(display.textContent) == secret_number){
            feedback.textContent = "Il a trouvé";
            display.textContent = "_";
            game_over = true;
        }
        
    }

    if(feedback.textContent == "Il a trouvé"){
    retry_btn.hidden = false;
    }
}


function restart():void{

    secret_number = Math.floor(Math.random() * 5000) + 1;
    count = 0;
    feedback.textContent = ""
    display.textContent = "_";
    attempts.textContent = "";
    retry_btn.hidden = true;
    console.log("Nombre secret : " + secret_number);
}

retry_btn.onclick = restart;
console.log("Nombre secret : " + secret_number);

