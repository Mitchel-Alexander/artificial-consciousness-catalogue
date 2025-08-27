const institutions = {
    "cimc": {
        name: "CIMC (California Institute for Machine Consciousness)",
        relevant_individuals: [
            { name: "Joscha Bach", bio: "Joscha Bach, Ph.D. is a German AI researcher and cognitive scientist known for his work on cognitive architectures, artificial general intelligence, and models of consciousness. He has worked as a researcher at the MIT Media Lab and the Harvard Program for Evolutionary Dynamics." }
        ],
        website: "https://cimc.ai/#/",
        content: `
            <p>The home page of CIMC’s website makes this striking claim:</p>
            <blockquote>“Attempting to control highly advanced agentic systems far more powerful than ourselves is unlikely to succeed. Our only viable path may be to create AIs that are conscious, enabling them to understand and share common ground with us.”</blockquote>
            <p>CIMC aims to advance the understanding of artificial consciousness and cognitive architectures, drawing on a range of disciplines including cognitive science, computational neuroscience, artificial intelligence, and the philosophy of mind.</p>
            <p>CIMC is an advocacy as well as a research organisation, urging the AI research community to take the possibility of machine consciousness seriously – to chart the territory of machine minds before we build them, and to establish moral and practical frameworks for their safe and beneficial integration into society.</p>
        `
    },
    "eleos": {
        name: "ELEOS",
        relevant_individuals: [
            { name: "Robert Long", bio: "Robert Long is a researcher focused on the philosophy and ethics of artificial intelligence. His work often explores the long-term future of AI, potential risks, and the moral status of artificial beings. He is a Research Fellow at the Future of Humanity Institute at the University of Oxford." }
        ],
        website: "https://eleosai.org/",
        content: `
            <p>ELEOS is a research non-profit focused on the ethical implications of artificial sentience. It seeks to ensure that if and when artificial consciousnesses arise, humans are prepared to treat them with moral consideration.</p>
            <p>The name “ELEOS” refers to the Greek personification of mercy and compassion. It was chosen because the organisation believes that artificial minds are potential moral patients rather than mere machines. It produces white papers, hosts interdisciplinary workshops, and collaborates with technologists to develop guidelines for consciousness-sensitive AI.</p>
            <p>It advocates for a “precautionary” ethical stance, erring on the side of protecting potential sentient entities rather than waiting for sentience to be conclusively proved to everyone’s complete satisfaction.</p>
        `
    },
    "sentience_institute": {
        name: "Sentience Institute",
        relevant_individuals: [
            { name: "Jacy Reese Anthis", bio: "Jacy Reese Anthis is a writer and researcher focused on animal and artificial sentience. He is a co-founder of the Sentience Institute and is known for his work on effective altruism and his book 'The End of Animal Farming'." }
        ],
        website: "https://www.sentienceinstitute.org/",
        content: `
            <p>The Sentience Institute is a think tank dedicated to expanding moral consideration to all sentient beings—biological or artificial, building on the intellectual tradition of effective altruism, in which Jacy Reese Anthis was a rising star before the movement was set back by Sam Bankman-Fried.</p>
            <p>The institute’s roots lie in animal ethics and factory farming reform, but its scope has broadened to include artificial sentience. It produces in-depth reports, opinion polls, and strategic foresight on how society might react to the emergence of machine minds. The Institute advocates for pre-emptive ethical norms and safeguards that can guide policy and AI development.</p>
        `
    },
    "sentient_futures": {
        name: "Sentient Futures",
        relevant_individuals: [],
        website: "https://www.sentientfutures.ai/",
        content: `
            <p>Sentient Futures exists to support and connect those who believe that paradigm shifts require strategic coordination, as the systems being developed today will shape the welfare of unimaginable numbers of sentient beings for generations to come.</p>
            <p>They identify the leverage points for weaving welfare into the core of future systems and cultivate the foundational community needed to activate them.</p>
        `
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const sidebarLinks = document.querySelectorAll('#sidebar ul li a');
    const contentArea = document.getElementById('content');

    const loadContent = (institutionKey) => {
        const institution = institutions[institutionKey];
        if (institution) {
            let content = `<h2>${institution.name}</h2>`;
            content += `<p><strong>Website:</strong> <a href="${institution.website}" target="_blank">${institution.website}</a></p>`;
            content += institution.content;
            if (institution.relevant_individuals && institution.relevant_individuals.length > 0) {
                content += `<h3>Relevant Individuals</h3>`;
                content += `<ul>`;
                institution.relevant_individuals.forEach(person => {
                    content += `<li><a href="#" class="individual-link" data-name="${person.name}">${person.name}</a></li>`;
                });
                content += `</ul>`;
            }
            contentArea.innerHTML = content;
            attachModalListeners();
        } else {
            contentArea.innerHTML = `<p>Institution not found.</p>`;
        }
    };

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const institutionKey = link.getAttribute('data-page');
            history.pushState(null, '', `?page=${institutionKey}`);
            loadContent(institutionKey);
        });
    });

    // Load content based on query param on page load
    const params = new URLSearchParams(window.location.search);
    const page = params.get('page');
    if (page) {
        loadContent(page);
    }

    const modal = document.getElementById('modal');
    const closeButton = document.querySelector('.close-button');
    const modalTitle = document.getElementById('modal-title');
    const modalBio = document.getElementById('modal-bio');

    const attachModalListeners = () => {
        const individualLinks = document.querySelectorAll('.individual-link');
        individualLinks.forEach(link => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                const personName = event.target.getAttribute('data-name');
                
                // Find the person's bio
                let personBio = '';
                for (const instKey in institutions) {
                    const foundPerson = institutions[instKey].relevant_individuals.find(p => p.name === personName);
                    if (foundPerson) {
                        personBio = foundPerson.bio;
                        break;
                    }
                }

                modalTitle.textContent = personName;
                modalBio.textContent = personBio;
                modal.style.display = 'block';
            });
        });
    };

    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });
});