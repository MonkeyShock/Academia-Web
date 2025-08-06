/**
 * Este evento 'DOMContentLoaded' é um dos mais importantes. Ele garante que todo o código
 * JavaScript dentro dele só será executado DEPOIS que a página HTML inteira for carregada
 * e o DOM (Document Object Model) estiver pronto. Isso evita erros de tentar manipular
 * um elemento que ainda não existe.
 */
document.addEventListener("DOMContentLoaded", () => {
  // Chama todas as funções de inicialização do site.
  setupMobileMenu();
  setupSmoothScroll();
  setupContactForm();
  setupImcCalculator();
  setupModal();
});

/**
 * Configura a funcionalidade do menu hambúrguer para dispositivos móveis.
 */
function setupMobileMenu() {
  const hamburger = document.querySelector(".hamburger-menu");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
  }
}

/**
 * Configura a rolagem suave para links de âncora (ex: href="#contact").
 */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });
}

/**
 * Configura o envio do formulário de contato.
 */
function setupContactForm() {
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Impede o recarregamento da página.

      setTimeout(() => {
        showModal(
          "Mensagem enviada com sucesso! Entraremos em contato em breve."
        );
        this.reset(); // Limpa o formulário.
      }, 1000);
    });
  }
}

/**
 * Configura a lógica da calculadora de IMC.
 */
function setupImcCalculator() {
  const imcForm = document.getElementById("imcForm");
  if (!imcForm) return; // Se não estiver na página IMC, a função para aqui.

  // Seleciona os containers do formulário e do resultado
  const formContainer = imcForm.parentElement;
  const resultCard = document.getElementById("imcResultCard");

  // Seleciona os elementos que serão manipulados
  const imcValueEl = document.getElementById("imcValue");
  const imcClassificationEl = document.getElementById("imcClassification");
  const imcDescriptionEl = document.getElementById("imcDescription");
  const recalculateButton = document.getElementById("recalculateButton");
  const weightInput = document.getElementById("weight");

  imcForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const weight = parseFloat(weightInput.value);
    const height = parseFloat(document.getElementById("height").value);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
      showModal("Por favor, insira valores válidos para peso e altura.");
      return;
    }

    const heightInMeters = height / 100;
    const imc = weight / (heightInMeters * heightInMeters);
    const result = getImcClassification(imc);

    imcValueEl.textContent = imc.toFixed(1);
    imcClassificationEl.textContent = result.classification;
    imcDescriptionEl.textContent = result.description;

    // Esconde o container do formulário e mostra o card de resultado
    formContainer.style.display = "none";
    resultCard.style.display = "block";
  });

  // O botão de recalcular agora esconde o resultado e mostra o formulário novamente.
  recalculateButton.addEventListener("click", () => {
    resultCard.style.display = "none";
    formContainer.style.display = "block";
    imcForm.reset();
    weightInput.focus();
  });
}

/**
 * Retorna a classificação e descrição para um valor de IMC.
 */
function getImcClassification(imc) {
  // Encontra a linha da tabela que corresponde ao IMC e a destaca
  const tableRows = document.querySelectorAll(".imc-table tbody tr");
  tableRows.forEach((row) => row.classList.remove("highlight"));

  if (imc < 18.5) {
    document.querySelector(".imc-underweight")?.classList.add("highlight");
    return {
      classification: "Abaixo do peso",
      description: "Você está abaixo do peso ideal. Procure um profissional.",
    };
  } else if (imc < 24.9) {
    document.querySelector(".imc-normal")?.classList.add("highlight");
    return {
      classification: "Peso normal",
      description: "Parabéns! Você está na faixa de peso ideal.",
    };
  } else if (imc < 29.9) {
    document.querySelector(".imc-overweight")?.classList.add("highlight");
    return {
      classification: "Sobrepeso",
      description: "Atenção! Você está com sobrepeso.",
    };
  } else if (imc < 34.9) {
    document.querySelector(".imc-obesity1")?.classList.add("highlight");
    return {
      classification: "Obesidade Grau I",
      description: "Sinal de alerta. Busque orientação profissional.",
    };
  } else if (imc < 39.9) {
    document.querySelector(".imc-obesity2")?.classList.add("highlight");
    return {
      classification: "Obesidade Grau II",
      description: "Sinal de alerta. Busque orientação profissional.",
    };
  } else {
    document.querySelector(".imc-obesity3")?.classList.add("highlight");
    return {
      classification: "Obesidade Grau III",
      description: "Sinal de alerta. Busque orientação profissional.",
    };
  }
}

/**
 * Configura os eventos do modal de notificação (abrir/fechar).
 */
function setupModal() {
  const modalOverlay = document.getElementById("notificationModal");
  const closeButton = document.getElementById("modalCloseButton");

  if (modalOverlay && closeButton) {
    closeButton.addEventListener("click", () => {
      modalOverlay.classList.remove("visible");
    });

    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove("visible");
      }
    });
  }
}

/**
 * Exibe o modal com uma mensagem customizada.
 * @param {string} message - A mensagem a ser exibida no modal.
 */
function showModal(message) {
  const modalOverlay = document.getElementById("notificationModal");
  const modalMessage = document.getElementById("modalMessage");

  if (modalOverlay && modalMessage) {
    modalMessage.textContent = message;
    modalOverlay.classList.add("visible");
  }
}
