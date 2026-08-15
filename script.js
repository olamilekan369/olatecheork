const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const revealItems = document.querySelectorAll('.reveal');
const techNodes = document.querySelectorAll('.tech-node');
const techPanel = document.getElementById('tech-panel');
const workflowSteps = document.querySelectorAll('.workflow-step');
const workflowDetail = document.getElementById('workflow-detail');
const form = document.querySelector('.contact-form');
const formStatus = document.getElementById('form-status');
const modal = document.getElementById('case-study-modal');
const modalBody = document.getElementById('modal-body');
const modalTitle = document.getElementById('modal-title');
const modalClose = document.querySelector('.modal-close');
const caseStudyButtons = document.querySelectorAll('.project-link');

const projectDetails = {
  ops: {
    title: 'AI Operations Workspace',
    body: 'A digital operations layer built to streamline lead review, client follow-up, and internal support workflows. The system combines AI-powered triage with structured business logic so repetitive coordination work is reduced while response quality improves.'
  },
  crm: {
    title: 'Sales Intelligence Platform',
    body: 'A custom CRM and reporting layer designed to centralize lead data, scoring logic, and follow-up tasks. The platform connects sales activity to a cleaner operational view so teams can track pipeline motion without jumping between disconnected tools.'
  },
  onboarding: {
    title: 'Client Onboarding Engine',
    body: 'An automation-first onboarding system for moving new clients through structured processes with less manual coordination. It connects intake, message delivery, reminders, and internal handoff steps into one reliable workflow that scales as a business grows.'
  }
};

const workflowDetails = {
  lead: {
    title: 'Lead enters website',
    body: 'A visitor arrives with intent. The system captures the context and routes the interaction into a structured workflow.'
  },
  ai: {
    title: 'AI qualifies lead',
    body: 'The agent evaluates the request, pulls in context and decides what to do next.'
  },
  crm: {
    title: 'CRM updated',
    body: 'The CRM receives the latest stage, notes and enrichment information.'
  },
  message: {
    title: 'Personalized message sent',
    body: 'The follow-up message is tailored to the lead’s context and intent.'
  },
  notify: {
    title: 'Sales team notified',
    body: 'The right team members are informed at the correct time with the latest context.'
  },
  book: {
    title: 'Appointment booked',
    body: 'The system uses the available workflow to confirm the next step and reduce noise.'
  },
  followup: {
    title: 'Follow-up automation begins',
    body: 'A structured sequence of reminders, updates and actions starts automatically.'
  }
};

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => observer.observe(item));
}

function initHeader() {
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileNav() {
  toggle?.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open');
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle?.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    });
  });
}

function initTechPanel() {
  techNodes.forEach((node) => {
    node.addEventListener('mouseenter', () => {
      const category = node.dataset.category || 'Technology';
      const info = node.dataset.info || 'Applied to practical product work.';
      techPanel.innerHTML = `
        <p class="tech-panel__label">${category}</p>
        <h3>${node.textContent.trim()}</h3>
        <p>${info}</p>
      `;
    });
    node.addEventListener('focus', () => {
      const category = node.dataset.category || 'Technology';
      const info = node.dataset.info || 'Applied to practical product work.';
      techPanel.innerHTML = `
        <p class="tech-panel__label">${category}</p>
        <h3>${node.textContent.trim()}</h3>
        <p>${info}</p>
      `;
    });
  });
}

function initWorkflow() {
  workflowSteps.forEach((step) => {
    step.addEventListener('click', () => {
      workflowSteps.forEach((item) => item.classList.remove('is-active'));
      step.classList.add('is-active');
      const detail = workflowDetails[step.dataset.step];
      if (detail) {
        workflowDetail.innerHTML = `<h3>${detail.title}</h3><p>${detail.body}</p>`;
      }
    });
  });
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function initForm() {
  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in your name, email and project description.';
      formStatus.className = 'form-status error';
      return;
    }

    if (!validateEmail(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.className = 'form-status error';
      return;
    }

    formStatus.className = 'form-status';
    formStatus.textContent = 'Thanks — your message is ready to be connected to your preferred endpoint.';
    form.reset();
  });
}

function initModal() {
  caseStudyButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const detail = projectDetails[button.dataset.project];
      if (detail) {
        modalTitle.textContent = detail.title;
        modalBody.textContent = detail.body;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });
}

function closeModal() {
  modal?.classList.remove('is-open');
  modal?.setAttribute('aria-hidden', 'true');
}

initReveal();
initHeader();
initMobileNav();
initTechPanel();
initWorkflow();
initForm();
initModal();
