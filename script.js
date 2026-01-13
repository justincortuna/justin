document.addEventListener('DOMcontentloaded', function() {
    const navlinks = document.querySelectorAll('header nav a ');
    navlinks.forEach(link => { 
        link.addEventListener('click',function(event){
            const targetId = this.getattribute('href');
            const targetelement = document.querySelector(targetId);
            if (targetElement)  {
                targetelement.scrollintoview({
                    behavior: 'smooth'

                });
            }

        });
    });

    const typewrittenspan = document.querySelector('.typewriter span');
    const words = ["designer","developer","creator"];
    let wordIndex = 0;
    let charIndex = 0;
    let isdeleting = false;
    function type() {
        const currentword = word [wordindex];
        if (!isdeleting){
            typewriterspan.textcontext = currentword.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === cerrentword.length) {
                isdeleting - true;
                setTimeout(Type, 1500);
            }else { 
                setTimeout(type, 100);

            }

        }else {
            typewrittenspan.textcontext = currentword.substring(0,charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isdeleting = false;
                wordIndex = (wordindex + 1) % words.length ;
                setTimeout(type, 500);
            }else {
                setTimeout(type, 50); 
            }
        }
    }
});