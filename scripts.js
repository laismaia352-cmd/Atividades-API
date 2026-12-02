class Cadastro {
    constructor() {
       this.nome = '';
       this.email = '';
       this.telefone = '';
       this.cep = '';
       this.rua = '';
       this.numero = '';
       this.bairro = '';
       this.cidade = '';
       this.estado = '';          
    }

    // Método para salvar os dados do cadastro  
    salvarDados() {
        this.nome = document.getElementById('nome').value;
        this.email = document.getElementById('email').value;    
        this.telefone = document.getElementById('telefone').value;
        this.cep = document.getElementById('CEP').value;
        this.rua = document.getElementById('rua').value;
        this.numero = document.getElementById('numero').value;
        this.bairro = document.getElementById('bairro').value;
        this.cidade = document.getElementById('cidade').value;
        this.estado = document.getElementById('estado').value;        
    }

    // Método para exibir os dados do cadastro
    exibirDados() {
        const dados = ` 
        Nome: ${this.nome}\n
        Email: ${this.email}\n
        Telefone: ${this.telefone}\n    
        CEP: ${this.cep}\n
        Rua: ${this.rua}\n
        Número: ${this.numero}\n    
        Bairro: ${this.bairro}\n
        Cidade: ${this.cidade}\n
        Estado: ${this.estado}\n    
    `;

        // Método para validação dos dados não preenchidos
        if (this.nome === '' || this.email === '' || this.telefone === '' || this.cep === '' || this.rua === '' || this.numero === '' || this.bairro === '' || this.cidade === '' || this.estado === '') {
            alert('Por favor, preencha todos os campos antes de confirmar.');
        }   

        //Método para validação do email
        else if (!this.validarEmail(this.email)) {
            alert('Por favor, insira um email válido.');
        }   

        else {
            alert(dados);
        }   

        //Método para validação do nome 
        else if (!this.validarNome(this.nome)) {
            alert('Por favor, insira um nome válido.');
        }

        //Método para validação do telefone
        else if (!this.validarTelefone(this.telefone)) {
            alert('Por favor, insira um telefone válido.');
        }

        //método para validação do CEP
        else if (!this.validarCEP(this.cep)) {
            alert('Por favor, insira um CEP válido.');
        }   

    //Método para validação da Rua  
    else if (!this.validarRua(this.rua)) {
        alert('Por favor, insira uma rua válida.');
    }       


    //método para buscar o endereço pelo CEP
    buscarEndereco() {
        const cep = this.cep.replace(/\D/g, ''); // Remove caracteres não numéricos 

        if (cep.length === 8) {
            fetch(`https://viacep.com.br/ws/${cep}/json/`)
                .then(response => response.json())
                .then(data => {
                    if (!data.erro) {
                        this.rua = data.logradouro;
                        this.bairro = data.bairro;
                        this.cidade = data.localidade;
                        this.estado = data.uf;
                    }
                });
        }
    }

    


