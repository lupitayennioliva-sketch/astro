const input = document.getElementById("filtro");
    const chips = document.querySelectorAll(".chip");
    const tarjetas = document.querySelectorAll(".card");
    const contador = document.getElementById("contador");
    const vacio = document.getElementById("vacio");
    let categoria = "todas";

    function aplicar() {
      const q = input.value.toLowerCase().trim();
      let visibles = 0;
      tarjetas.forEach((c) => {
        const coincide =
          c.dataset.texto.includes(q) &&
          (categoria === "todas" || c.dataset.cat === categoria);
        c.hidden = !coincide;
        if (coincide) visibles++;
      });
      contador.textContent = `Mostrando ${visibles} de ${tarjetas.length} productos`;
      vacio.hidden = visibles > 0;
    }

    input.addEventListener("input", aplicar);
    chips.forEach((chip) =>
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("activo"));
        chip.classList.add("activo");
        categoria = chip.dataset.cat;
        aplicar();
      })
    );