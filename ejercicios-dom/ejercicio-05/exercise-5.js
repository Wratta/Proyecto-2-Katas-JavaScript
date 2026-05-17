const albums = [
          "De Mysteriis Dom Sathanas",
          "Reign of Blood",
          "Ride the Lightning",
          "Painkiller",
          "Iron Fist",
        ];

        const mainContainer = document.querySelector('#app-content');


        const ulList = document.createElement('ul');
        ulList.className = 'album-list'; 


        for (const album of albums) {
            
            const liItem = document.createElement('li');
            liItem.className = 'album-item';


            const infoDiv = document.createElement('div');
            infoDiv.className = 'album-info';

            const icon = document.createElement('div');
            icon.className = 'album-icon';

            const titleSpan = document.createElement('span');
            titleSpan.className = 'album-title';
            titleSpan.textContent = album;

            infoDiv.appendChild(icon);
            infoDiv.appendChild(titleSpan);

            const likeBtn = document.createElement('button');
            likeBtn.className = 'like-btn';
            likeBtn.textContent = '🤘 Fav';

            likeBtn.addEventListener('click', function() {
                likeBtn.classList.toggle('active');
                if (likeBtn.classList.contains('active')) {
                    likeBtn.textContent = '🔥 ¡Añadido!';
                } else {
                    likeBtn.textContent = '🤘 Fav';
                }
            });

            liItem.appendChild(infoDiv);
            liItem.appendChild(likeBtn);

            ulList.appendChild(liItem);
        }
mainContainer.appendChild(ulList);