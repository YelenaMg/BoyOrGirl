document.addEventListener('DOMContentLoaded', () => {
    
    // ====================================================
    // SCROLL REVEAL ՖՈՒՆԿՑԻԱՆ
    // ====================================================
    
    const sectionsToReveal = document.querySelectorAll('.reveal-content');

    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    sectionsToReveal.forEach(section => {
        observer.observe(section);
    });
    
    
    // ====================================================
    // ՔՎԵԱՐԿՈՒԹՅԱՆ ՖՈՒՆԿՑԻԱՆԵՐԸ (ՇՏԿՎԱԾ)
    // ====================================================
    
    const pinkVoteElement = document.querySelector('.vote-item[data-gender="girl"]');
    const blueVoteElement = document.querySelector('.vote-item[data-gender="boy"]');
    const girlVotesCount = document.getElementById('girl-votes');
    const boyVotesCount = document.getElementById('boy-votes');
    
    const PINK_KEY = 'genderRevealPinkVotes';
    const BLUE_KEY = 'genderRevealBlueVotes';
    const VOTED_KEY = 'genderRevealHasVoted';

    // 1. Ստանալ քվեն localStorage-ից կամ սկզբնական HTML-ի արժեքը
    const getInitialOrStoredVotes = (element, key) => {
        // Սկզբնական HTML-ի արժեքը
        const initialValue = parseInt(element.textContent.trim());
        
        // Ստուգել localStorage-ը
        let storedValue = localStorage.getItem(key);
        
        if (storedValue === null) {
             // Եթե localStorage-ում չկա, դնել սկզբնական արժեքը
             localStorage.setItem(key, initialValue.toString());
             return initialValue;
        }
        
        // Վերադարձնել localStorage-ի արժեքը
        return parseInt(storedValue);
    };

    // 2. Թարմացնել ցուցադրումը
    const updateDisplay = () => {
        // Այս տողերը ապահովում են, որ մենք միշտ ցուցադրում ենք localStorage-ի արժեքը
        const pinkVotes = getInitialOrStoredVotes(girlVotesCount, PINK_KEY);
        const blueVotes = getInitialOrStoredVotes(boyVotesCount, BLUE_KEY);

        girlVotesCount.textContent = pinkVotes;
        boyVotesCount.textContent = blueVotes;
        
        // Ստուգել, թե արդյոք քվեարկվել է
        if (localStorage.getItem(VOTED_KEY)) {
            disableVoting();
        }
    };
    
    // 3. Անջատել քվեարկությունը
    const disableVoting = (chosenSide = null) => {
        document.querySelectorAll('.vote-item').forEach(item => {
            item.style.pointerEvents = 'none'; // Անջատել բոլորը

            if (chosenSide && item.getAttribute('data-gender') === chosenSide) {
                // Ակտիվ քվեի ոճը
                item.classList.add('active-vote');
            } else if (chosenSide) {
                // Մյուս քվեի ոճը
                item.style.opacity = '0.5'; 
            } else {
                 // Եթե էջը բացվում է քվեարկելուց հետո
                 // Քանի որ մենք չգիտենք, թե որն է եղել ընտրվածը, բոլորը մի փոքր կխամրեն
                 item.style.opacity = '0.7';
            }
        });
    };
    
    // 4. Քվեարկության գործընթացը
    const handleVote = (voteKey, chosenSide) => {
        if (localStorage.getItem(VOTED_KEY)) {
            alert('Դուք արդեն քվեարկել եք։ Միայն մեկ քվեարկություն է թույլատրվում։');
            return;
        }
        
        // Բարձրացնել քվեն
        let currentVotes = getInitialOrStoredVotes(chosenSide === 'girl' ? girlVotesCount : boyVotesCount, voteKey);
        currentVotes++;
        
        // Պահպանել localStorage-ում
        localStorage.setItem(voteKey, currentVotes.toString());
        
        // Նշել, որ քվեարկված է
        localStorage.setItem(VOTED_KEY, 'true');
        
        // Թարմացնել ցուցադրումը և անջատել
        updateDisplay();
        disableVoting(chosenSide);

        alert(`Շնորհակալություն քվեարկելու համար ${chosenSide} կողմ։`);
    };

    // 5. Իվենթ լսողները
    pinkVoteElement.addEventListener('click', () => handleVote(PINK_KEY, 'girl'));
    blueVoteElement.addEventListener('click', () => handleVote(BLUE_KEY, 'boy'));

    // Էջը բեռնվելիս՝ նախնականացում
    updateDisplay();
    
    
    // ====================================================
    // RSVP ՁԵՎԱԹՂԹԻ ՄՇԱԿՈՒՄ
    // ====================================================
    
    const rsvpForm = document.getElementById('rsvp-form');
    const rsvpMessage = document.getElementById('rsvp-message');
    
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const attendance = document.querySelector('input[name="attendance"]:checked');
            const nameInput = document.getElementById('guest-name').value;
            
            if (attendance && attendance.value === 'yes') {
                rsvpMessage.style.display = 'block';
                rsvpMessage.style.color = 'green';
                rsvpMessage.textContent = `Շնորհակալություն, ${nameInput}։ Ձեր մասնակցությունը հաստատված է։`;
            } else if (attendance && attendance.value === 'no') {
                 rsvpMessage.style.display = 'block';
                 rsvpMessage.style.color = 'red';
                 rsvpMessage.textContent = `Շնորհակալություն, ${nameInput}։ Ցավում ենք, որ չեք կարող մասնակցել։`;
            } else {
                 rsvpMessage.style.display = 'block';
                 rsvpMessage.style.color = 'red';
                 rsvpMessage.textContent = `Խնդրում ենք ընտրել մասնակցության տարբերակը։`;
            }
        });
    }

});