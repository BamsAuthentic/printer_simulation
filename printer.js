// 1 Classe Queue (File d'attente)
class Queue {
    constructor() {
        this.items = [];
    }

    // Ajouter un élément à la fin de la file
    enqueue(element) {
        this.items.push(element);
    }

    // Retirer l'élément au début de la file
    dequeue() {
        if (this.isEmpty()) {
            return "La file est vide";
        }
        return this.items.shift();
    }

    // Voir le premier élément sans le retirer
    peek() {
        if (this.isEmpty()) {
            return "La file est vide";
        }
        return this.items[0];
    }

    // Vérifier si la file est vide
    isEmpty() {
        return this.items.length === 0;
    }

    // Afficher la file
    printQueue() {
        return this.items;
    }
}


// 2 Classe PrinterQueue
class PrinterQueue {
    constructor() {
        this.queue = new Queue();
    }

    // Ajouter un travail d'impression
    addJob(name, pages) {
        const job = { name, pages };
        this.queue.enqueue(job);
        console.log(`Travail ajouté : ${name} (${pages} pages)`);
    }

    // Traiter le travail suivant
    processJob() {
        if (this.queue.isEmpty()) {
            console.log("Aucun travail à traiter.");
            return;
        }

        const job = this.queue.dequeue();
        console.log(`Impression en cours : ${job.name} - ${job.pages} pages`);
        console.log("Impression terminée !");
    }

    // Afficher les travaux en attente
    showQueue() {
        if (this.queue.isEmpty()) {
            console.log("La file d'impression est vide.");
        } else {
            console.log("Travaux en attente :");
            console.log(this.queue.printQueue());
        }
    }
}

// 3 Simulation

const printer = new PrinterQueue();

// Ajouter des travaux
printer.addJob("Rapport.pdf", 10);
printer.addJob("Facture.docx", 3);
printer.addJob("Présentation.pptx", 15);

// Afficher la file
printer.showQueue();

// Traiter les travaux
printer.processJob();
printer.processJob();

// Afficher la file restante
printer.showQueue();
