// Pemetaan tech stack ke logo SVG (Devicon / Simple Icons).
// Jika tidak ada di daftar, akan otomatis ditampilkan sebagai badge teks.
(function () {
  "use strict";

  var DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";

  var TECH_LOGOS = {
    "Spring Boot": { src: DEVICON + "spring/spring-original.svg" },
    "PostgreSQL": { src: DEVICON + "postgresql/postgresql-original.svg" },
    "Next.js": { src: DEVICON + "nextjs/nextjs-original.svg", invertDark: true },
    "React": { src: DEVICON + "react/react-original.svg" },
    "TypeScript": { src: DEVICON + "typescript/typescript-original.svg" },
    "Prisma": { src: DEVICON + "prisma/prisma-original.svg", invertDark: true },
    "Laravel": { src: DEVICON + "laravel/laravel-original.svg" },
    "PHP": { src: DEVICON + "php/php-original.svg" },
    "PHP Native": { src: DEVICON + "php/php-original.svg" },
    "MySQL": { src: DEVICON + "mysql/mysql-original.svg" },
    "Java": { src: DEVICON + "java/java-original.svg" },
    "Kotlin": { src: DEVICON + "kotlin/kotlin-original.svg" },
    "Jetpack Compose": { src: DEVICON + "jetpackcompose/jetpackcompose-original.svg" },
    "Firebase": { src: DEVICON + "firebase/firebase-original.svg" },
    "SQLite": { src: DEVICON + "sqlite/sqlite-original.svg" },
    "JavaScript": { src: DEVICON + "javascript/javascript-original.svg" },
    "HTML": { src: DEVICON + "html5/html5-original.svg" },
    "CSS": { src: DEVICON + "css3/css3-original.svg" },
    "MinIO": { src: "https://cdn.simpleicons.org/minio/C72E49" },
    "MQTT": { src: "https://cdn.simpleicons.org/mqtt/8B5CF6" }
  };

  window.renderTechList = function (tags, showLabel) {
    var ul = document.createElement("ul");
    ul.className = showLabel ? "tags tags-detailed" : "tags";

    tags.forEach(function (name) {
      var li = document.createElement("li");
      var logo = TECH_LOGOS[name];

      if (logo) {
        li.className = showLabel ? "tag-with-icon" : "tag-icon-only";
        li.setAttribute("title", name);
        li.setAttribute("aria-label", name);

        var img = document.createElement("img");
        img.src = logo.src;
        img.alt = name;
        img.loading = "lazy";
        img.className = logo.invertDark ? "tech-icon invert-dark" : "tech-icon";

        // Fallback ke teks jika gambar gagal dimuat (misalnya offline).
        img.addEventListener("error", function () {
          li.className = "";
          li.textContent = name;
        });

        li.appendChild(img);
        if (showLabel) {
          var span = document.createElement("span");
          span.textContent = name;
          li.appendChild(span);
        }
      } else {
        li.textContent = name;
      }

      ul.appendChild(li);
    });

    return ul;
  };
})();
