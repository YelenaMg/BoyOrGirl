document.addEventListener('DOMContentLoaded', () => {
    // Տարրերի ընտրություն
    const pinkVote = document.querySelector('.pink-side');
    const blueVote = document.querySelector('.blue-side');
    const pinkCountSpan = pinkVote.querySelector('.vote-count');
    const blueCountSpan = blueVote.querySelector('.vote-count');
    const voteItems = document.querySelectorAll('.vote-item');

    // Բանալիներ Local Storage-ի համար
    const PINK_KEY = 'genderRevealPinkVotes';
    const BLUE_KEY = 'genderRevealBlueVotes';
    const VOTED_KEY = 'genderRevealHasVoted';

    // Ֆունկցիա՝ ձայների քանակը ստանալու համար
    const getVotes = (key) => {
        const count = localStorage.getItem(key);
        // Եթե չկա, վերադարձնում ենք 0, այլապես՝ թիվ
        return count ? parseInt(count) : 0;
    };

    // Ֆունկցիա՝ էկրանին ձայների թարմացման համար
    const updateDisplay = () => {
        const pinkVotes = getVotes(PINK_KEY);
        const blueVotes = getVotes(BLUE_KEY);

        pinkCountSpan.textContent = `Աղջիկ (${pinkVotes})`;
        blueCountSpan.textContent = `Տղա (${blueVotes})`;
    };

    // Ֆունկցիա՝ քվեարկությունը անջատելու համար
    const disableVoting = (chosenSide = null) => {
        voteItems.forEach(item => {
            item.style.pointerEvents = 'none';
            item.style.opacity = '0.7';

            // Ընտրված տարբերակը շեշտելու համար
            if (chosenSide && item.classList.contains(chosenSide)) {
                item.style.opacity = '1';
                item.style.transform = 'scale(1.1)';
            } else if (chosenSide) {
                // Մյուս տարբերակը մգացնելու համար
                item.style.opacity = '0.5'; 
            }
        });
        localStorage.setItem(VOTED_KEY, 'true');
    };

    // Ֆունկցիա՝ քվեարկելու համար
    const handleVote = (voteKey, chosenSide) => {
        if (localStorage.getItem(VOTED_KEY)) {
            alert('Դուք արդեն քվեարկել եք։ Միայն մեկ քվեարկություն է թույլատրվում։');
            return;
        }

        // Ձայնի ավելացում
        let currentVotes = getVotes(voteKey);
        currentVotes++;
        localStorage.setItem(voteKey, currentVotes.toString());
        
        updateDisplay();
        disableVoting(chosenSide);
    };

    // Իրադարձությունների լսում
    pinkVote.addEventListener('click', () => handleVote(PINK_KEY, 'pink-side'));
    blueVote.addEventListener('click', () => handleVote(BLUE_KEY, 'blue-side'));

    // Էջը բեռնվելիս՝ ստուգում
    updateDisplay();
    if (localStorage.getItem(VOTED_KEY)) {
        // Եթե քվեարկել է, անջատում ենք հնարավորությունը և ընդգծում ընտրվածը (եթե անհրաժեշտ է)
        disableVoting();
    }
});