import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { enviroment } from '../../enviroments/enviroments';


@Injectable({
  providedIn: 'root'
})
export class Supabase 
{

  supabase : SupabaseClient;

  constructor()
  {
    this.supabase = createClient(enviroment.supabaseUrl,enviroment.supabaseKey);
  }

  async uploadFile(bucket : string,filepath : string,file : File)
  {
    return await this.supabase.storage.from(bucket).upload(filepath,file);
  }

  async getPublicUrl(bucket : string , filepath : string)
  {
    const { data } = this.supabase.storage.from(bucket).getPublicUrl(filepath);

    return data.publicUrl;
  }

  async removeFile(bucket : string , filepath : string)
  {
    return await this.supabase.storage.from(bucket).remove([filepath]);
  }

  async crearBucket()
  {
    const { data , error } = await this.supabase.storage.createBucket('fotos' , {
      public : true,
      allowedMimeTypes : ['image/*'],
      fileSizeLimit : '1MB',
    });
    
    return { data , error};
  }
  
}
