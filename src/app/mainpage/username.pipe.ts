import { Pipe, PipeTransform } from '@angular/core';
import { CredentialsService } from '../auth/credentials.service';

@Pipe({
  name: 'username',
})
export class UsernamePipe implements PipeTransform {
  constructor(private credentialsService: CredentialsService) {}

  transform(value: string): string {
    const credentials = this.credentialsService.credentials;
    const username = (credentials && credentials.username) || 'User';
    return `${value} ${username}`;
  }
}

