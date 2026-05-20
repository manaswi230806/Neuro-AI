console.log("NeuroAI Website Loaded Successfully");

function openModal(plan){

    document.getElementById("selectedPlan").value = plan;

    let subscriptionModal = new bootstrap.Modal(
        document.getElementById('subscriptionModal')
    );

    subscriptionModal.show();

}



document.getElementById("subscriptionForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Subscription Successful! Thank you for choosing NeuroAI.");

    let modalElement = document.getElementById('subscriptionModal');

    let modalInstance = bootstrap.Modal.getInstance(modalElement);

    modalInstance.hide();

    this.reset();

});