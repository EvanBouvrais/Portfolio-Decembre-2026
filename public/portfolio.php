<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portfolio</title>
    <link href="../styles/output.css" rel="stylesheet">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Anton&display=swap" rel="stylesheet">
</head>


<body class='text-white'>
    
   <main class="w-full min-h-dvh flex flex-col">

        <header class="bg-[#181A29] h-[20dvh] shrink-0 w-full flex justify-center items-center font-['Anton'] text-[3vw]">

            <h1 class="pr-1 scale-y-150">EVAN</h1>
            <h1 class="scale-y-150">BOUVRAIS</h1>  

        </header>

        <section id="upper-part" class="bg-[#181A29] flex-1 min-h-[80dvh] flex flex-row">

            <section id="about-me" class="group h-fit ml-[1dvw] mr-[0.5dvw] mt-[10dvh] p-[1.5dvw] w-[47.5dvw] 
            rounded-2xl">

                <!-- ici viens s'incruster la partial correspondante à la bonne section -->

            </section>

            
            <!-- scale-125 when clicked -->
            <nav class="w-[50dvw] mt-[10dvh] flex flex-row gap-[1dvw]">

                <div class="card-tilt h-[35dvh] w-[9dvw] transition-transform duration-0" data-section="AboutMe">
                    <img src="../assets/images/Me.png" alt="A propos de moi" class=" w-full h-full grayscale hover:grayscale-0 object-cover 
                    transition-[filter] duration-800">
                </div>

                <div class="card-tilt h-[35dvh] w-[9dvw] transition-transform duration-0" data-section="ComparOperator">
                    <img src="../assets/images/ComparOperator.png" alt="ComparOperator" class="w-full grayscale h-full 
                    object-[48%_50%] object-cover hover:grayscale-0 transition-[filter] duration-800">
                </div>

                <div class="card-tilt h-[35dvh] w-[9dvw] transition-transform duration-0" data-section="RoguelikeRPG">
                    <img src="../assets/images/RoguelikeRPG.webp" alt="RoguelikeRPG" class="bg-black/70 grayscale w-full 
                    h-full object-left object-cover hover:grayscale-0 transition-[filter] duration-800">
                </div>

                <div class="card-tilt h-[35dvh] w-[9dvw] transition-transform duration-0" data-section="Spooderfy">
                    <img src="../assets/images/Spooderfy.png" alt="Spooderfy" class="bg-black/70 w-full grayscale h-full 
                    scale-100 object-cover hover:grayscale-0 transition-[filter] duration-800">
                </div>

                <div class="card-tilt h-[35dvh] w-[9dvw] transition-transform duration-0" data-section="Socials">
                    <img src="../assets/images/Socials.png" alt="Mes réseaux" class="w-full h-full grayscale object-cover 
                    hover:grayscale-0 transition-[filter] duration-800">
                </div>

            </nav>

        </section>

        <section id="project-section" class="hidden shrink-0 w-full min-h-dvh overflow-y-auto bg-[#131521]">



        </section>
        

    </main>

<script src="../scripts/script.js"></script>
</body>
</html>