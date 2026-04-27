const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);
const btnSu = $(".btn--success");
const btnWa = $(".btn--warn");
const btnEr = $(".btn--danger");

btnSu.addEventListener("click", btnSuccess);
btnWa.addEventListener("click", btnWarn);
btnEr.addEventListener("click", btnError);

function btnSuccess() {
  toast({
    title: "Success",
    message: "Indicates that an action has been completed successfully.",
    type: "success",
    duration: 10000,
  });
}
function btnWarn() {
  toast({
    title: "Warning",
    message:
      "Indicates a potential problem or an important notice that requires user attention.",
    type: "warn",
    duration: 10000,
  });
}
function btnError() {
  toast({
    title: "Error",
    message:
      "Indicates that an error has occurred and the requested action could not be completed.",
    type: "error",
    duration: 10000,
  });
}

function toast({ title = "", message = "", type = "info", duration = 3000 }) {
  const second = (duration / 1000).toFixed(2);
  const main = $("#toast");
  if (main) {
    const toast = document.createElement("div");
    //auto remove toast
    const autoRemove = setTimeout(
      () => main.removeChild(toast),
      duration + 1000,
    );
    const icons = {
      success: "fa-solid fa-circle-check",
      info: "fa-solid fa-circle-info",
      warn: "fa-solid fa-circle-exclamation",
      error: "fa-solid fa-circle-xmark",
    };
    const icon = icons[type];
    toast.classList.add("toast", `toast--${type}`);
    toast.style.animation = `slideToLeft 0.5s ease forwards,
                            autoFadeOut 1s ease ${second}s forwards`;
    toast.innerHTML = ` <div class="toast__icon">
                            <i class="${icon}"></i>
                        </div>
                            <div class="toast__body">
                            <h3 class="toast__body__title">${title}</h3>
                            <p class="toast__body__msg">
                                ${message}
                            </p>
                            </div>
                            <div class="toast__close"><i class="fa-solid fa-xmark"></i></div>
                        </div>`;
    main.appendChild(toast);
    //remove toast when click
    const btnClose = toast.querySelector(".toast__close");

    btnClose.addEventListener("click", function () {
      clearTimeout(autoRemove); //xoa autoremote
      //them animation truot ra khi click close
      toast.style.animation = `fadeOut .3s ease`;
      //xoa sau 1 khoang thoi gian de render animation
      setTimeout(() => {
        main.removeChild(toast);
      }, 300);
    });
  }
}
