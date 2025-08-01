function error(err, req, res, next){
    console.log("Une erreur  c'est produite", err.message)
    res.status(err.status||500).json({
        success:false,
        message:err.message || "Erreur à l'interieur du serveur"

    })
}
module.exports= error



