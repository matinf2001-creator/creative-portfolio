$(function() {
    const $grid = $(".grid").isotope({
        itemSelector: ".grid-item",
        layoutMode: "fitRows"
    })

    let filterValue = "*";
    let startDate = null;
    let endDate = null;
    $(".filter-btn").on("click", function(){
        $(".filter-btn").removeClass("active");
        $(".filter-btn").attr("aria-pressed", false);
        filterValue = $(this).attr("data-filter");
        $grid.isotope({
            filter: updateFilter
        });
        $(this).addClass("active");
        $(this).attr("aria-pressed", true);
    })

    $(".start-date").datepicker({
        dateFormat: "yy-mm-dd"
    });
    $(".end-date").datepicker({
        dateFormat: "yy-mm-dd"
    });

    $(".search-btn").on("click", function() {
        startDate = $(".start-date").datepicker("getDate");
        endDate = $(".end-date").datepicker("getDate");
        if (startDate && endDate && startDate > endDate) return;
        $grid.isotope({
            filter: updateFilter
        });
    });

    function updateFilter(){
        const date = new Date($(this).attr("data-date"));
        const index = $(this).index();

        if (index >= visibleCount) {
            return false;
        }

        if (filterValue !== "*"){
            if (!$(this).hasClass(filterValue.replace(".", ""))) {
                return false;
            }
        }

        if (isNaN(date.getTime())) return false;
        if (startDate && endDate) {
            return startDate <= date && date <= endDate;
        } else if (startDate) {
            return date >= startDate;
        } else if (endDate) {
            return date <= endDate;
        } 
    
        return true;
    }

    $(".reset-btn").on("click", function() {
        $(".filter-btn").removeClass("active");
        $(".all").addClass("active");
        filterValue = "*";
        $(".start-date").datepicker("setDate", null);
        $(".end-date").datepicker("setDate", null);
        $(".filter-btn").attr("aria-pressed", false);
        $(".all").attr("aria-pressed", true);
        startDate = null;
        endDate = null;
        visibleCount = 6;
        updateLoadButton();
        $grid.isotope({
            filter: updateFilter
        });
    });

    let visibleCount = 6;
    const itemPerLoad = 3;
    const $items = $(".grid-item");

    $grid.isotope({
        filter: updateFilter
    })

    updateLoadButton();
    $(".load-btn").on("click", function(){
        visibleCount += itemPerLoad;

        updateLoadButton();

        $grid.isotope({
            filter: updateFilter
        })
    })

    function updateLoadButton() {
        if (visibleCount >= $items.length) {
            $(".load-btn").hide();
        } else {
            $(".load-btn").show();
        }
    }

    function updateGallery(index) {
        const visibleItems = $grid.isotope("getFilteredItemElements");

        let items = [];
        visibleItems.forEach(item => {
            const $link = $(item).find("a");

            const href = $link.attr("href");
            const title = $link.attr("title");
            const galleryItem = {
                src: href,
                type: "image",
                title
            }
            items.push(galleryItem);
        });

        $.magnificPopup.open({
            items: items,
            gallery: {
                enabled: true
            },
            closeOnContentClick: true,
            mainClass: "my-popup",
            type: "image",
            image: {
                titleSrc: "title"
            }
        }, index);
    }

    $(".grid").on("click", "a", function(e) {
        e.preventDefault();

        const card = $(this).closest(".grid-item");
        
        const visibleItems = $grid.isotope("getFilteredItemElements");
        const index = visibleItems.indexOf(card[0]);
        updateGallery(index);
    });

    $.validator.addMethod(
        "phoneNumber",
        function(value, element) {
            if (this.optional(element)) {
                return true;
            }
            return /^(?=.*[0-9])[0-9-]+$/.test(value);
        },
        "電話番号は数字とハイフンで入力してください"
    )

    $.validator.addMethod(
        "equalEmail",
        function(value, element) {
            if (this.optional(element)) {
                return true;
            }
            const email = $("input[name='email']").val();

            return email === value;
        },
        "メールアドレスが異なります"
    )

    let inSending = false;
    const timers = new WeakMap();
    const validator = $("#contact-form").validate({
        onkeyup: function(element, event) {
            if (timers.has(element)) {
                clearTimeout(timers.get(element));
            }
            timers.set(element, setTimeout(() => {
                this.element(element);
                timers.delete(element);
            }, 500));
        },
        onfocusout: false,
        onclick: false,
        errorElement: "span",
        errorClass: "form-error",
        highlight: function(element) {
            $(element)
                .addClass("is-invalid")
                .attr("aria-invalid", "true");
        },
        unhighlight: function(element) {
            $(element)
                .removeClass("is-invalid")
                .addClass("is-valid")
                .attr("aria-invalid", "false")
                .removeAttr("aria-describedby");
        },
        errorPlacement: function(error, element) {
            const name = $(element).attr("name");
            error.attr("id", name + "-error");
            element.attr("aria-describedby", name+"-error");
            error.insertAfter(element);
        },
        submitHandler: function(form) {
            const data = $(form).serialize();

            if (inSending) return;
            inSending = true;
            $.ajax({
                url: "",
                type: "POST",
                data: data,
                success: function(response) {
                    console.log("送信成功");
                    $("#form-message")
                        .text("お問い合わせを送信しました")
                        .addClass("success")
                        .removeClass("error");
                    form.reset();
                    validator.resetForm();
                },
                error: function(xhr, status, error){
                    console.log("送信失敗");
                    console.log(status);
                    console.log(error);
                    $("#form-message")
                        .text("送信に失敗しました。もう一度お試しください")
                        .addClass("error")
                        .removeClass("success");
                },
                beforeSend:  function() {
                    $(".submit-btn").prop("disabled", true);
                    $(".submit-btn").text("送信中...");
                    $("#form-message")
                        .text("")
                        .removeClass("success error");
                },
                complete: function() {
                    $(".submit-btn").prop("disabled", false);
                    $(".submit-btn").text("送信");
                    inSending = false;
                }
            })
        },
        invalidHandler: function(event, validator) {
            const firstError = validator.errorList[0].element;
            firstError.focus();
            firstError.scrollIntoView({
                behavior: "smooth",
                block: "center"
            })
        },
        rules: {
            username: {
                required: true
            },
            email : {
                email: true,
                required: true
            },
            email_confirm: {
                required: true,
                email: true,
                equalEmail: true
            },
            subject: {
                required: true
            },
            message: {
                required: true,
                minlength: 10,
                maxlength: 500
            },
            phone: {
                required: true,
                phoneNumber: true
            }
        },
        messages: {
            username: {
                required: "お名前を入力してください"
            },
            email: {
                required: "メールアドレスを入力してください",
                email: "メール形式で入力してください"
            },
            subject: {
                required: "件名を入力してください"
            },
            message: {
                required: "内容を入力してください",
                minlength: "内容は10文字以上を入力してください",
                maxlength: "内容は500文字以内で入力してください"
            },
            phone: {
                required: "電話番号を入力してください",
                phoneNumber: "電話番号は数字とハイフンで入力してください"
            },
            email_confirm: {
                required: "確認用メールアドレスを入力してください",
                email: "メール形式で入力してください",
                equalEmail: "メールアドレスが一致しません"
            }
        }
    })
})