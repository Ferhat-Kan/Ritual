$(function(){
    var form = $('#appointment_form');
    var formMessages = $('#msg-status');

    $(form).submit(function(event){
        event.preventDefault();

        // Form verilerini al
        var formData = {
            name: $('#app_name').val(),
            email: $('#app_email').val(),
            phone: $('#app_phone').val(),
            datetime: $('#app_datetime').val(),
            service: $('#app_services').val(),
            barber: $('#app_barbers').val(),
            notes: $('#app_notes').val(),
            timestamp: new Date().toISOString()
        };

        // Validasyon kontrolü
        if (!formData.name || !formData.email || !formData.phone || !formData.datetime || !formData.service || !formData.barber) {
            $(formMessages).removeClass('alert-success').addClass('alert-danger');
            $(formMessages).text('Vul alstublieft alle verplichte velden in.');
            $(formMessages).show();
            return;
        }

        // Local storage'a kaydet
        try {
            var appointments = JSON.parse(localStorage.getItem('riul_appointments') || '[]');
            appointments.push(formData);
            localStorage.setItem('riul_appointments', JSON.stringify(appointments));

            // Success mesajı
            $(formMessages).removeClass('alert-danger').addClass('alert-success');
            $(formMessages).text('Uw afspraak is succesvol ingepland! We nemen spoedig contact met u op.');
            $(formMessages).show();

            // Form'u temizle
            $('#app_name').val('');
            $('#app_email').val('');
            $('#app_phone').val('');
            $('#app_datetime').val('');
            $('#app_services').val('');
            $('#app_barbers').val('');
            $('#app_notes').val('');

            // 3 saniye sonra mesajı gizle
            setTimeout(function() {
                $(formMessages).fadeOut();
            }, 3000);

        } catch (error) {
            $(formMessages).removeClass('alert-success').addClass('alert-danger');
            $(formMessages).text('Er is een fout opgetreden. Probeer het opnieuw.');
            $(formMessages).show();
        }
    });
});