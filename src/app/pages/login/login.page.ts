import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  email = '';
  senha = '';

  constructor(
    private alertController: AlertController,
    private toastController: ToastController,
    private router: Router
  ) { }

  ngOnInit() {
  }

  private isEmailValido(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  async entrar() {
    if (!this.email?.trim() || !this.senha?.trim()) {
      const toast = await this.toastController.create({
        message: 'Preencha e-mail e senha para entrar.',
        duration: 1800,
        color: 'warning',
        position: 'top'
      });
      await toast.present();
      return;
    }

    await this.router.navigate(['/relatorios']);
  }

  async recuperarSenha() {
    const alert = await this.alertController.create({
      cssClass: 'forgot-password-alert',
      header: 'Recuperar senha',
      message: 'Informe o e-mail cadastrado para receber o link de recuperacao.',
      inputs: [
        {
          name: 'email',
          type: 'email',
          placeholder: 'seuemail@exemplo.com',
          value: this.email?.trim(),
          attributes: {
            autocapitalize: 'off',
            autocorrect: 'off',
            inputmode: 'email'
          }
        }
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Enviar link',
          handler: async (data) => {
            const email = String(data?.email || '').trim();
            if (!this.isEmailValido(email)) {
              const invalidToast = await this.toastController.create({
                message: 'Digite um e-mail valido para continuar.',
                duration: 2000,
                color: 'danger',
                position: 'top'
              });
              await invalidToast.present();
              return false;
            }

            this.email = email;
            const successToast = await this.toastController.create({
              message: `Link de recuperacao enviado para ${email}.`,
              duration: 2400,
              color: 'success',
              position: 'top'
            });
            await successToast.present();
            return true;
          }
        }
      ]
    });

    await alert.present();
  }
}
