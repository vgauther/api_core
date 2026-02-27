<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

class ApiController extends AbstractController
{
    #[Route('/api/login', name: 'api_login', methods: ['POST'])]
    public function login(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        
        // Simulation de login (pour test)
       $email = $data['email'] ?? '';
$password = $data['password'] ?? '';

if ($email === 'lovson@kamel.com' && $password === 'password') {
    return new JsonResponse([
        'token' => 'fake-jwt-token-12345',
        'user' => $email
    ]);
}

        return new JsonResponse(['error' => 'Identifiants invalides'], 401);
    }

    #[Route('/api/prenom/aleatoire', name: 'api_prenom_random', methods: ['GET'])]
    public function getPrenomAleatoire(Request $request): JsonResponse
    {
        $garcons = ['Lovson', 'Kamel', 'Léo', 'Victor', 'Arthur'];
        $filles = ['Léa', 'Emma', 'Jade', 'Manon', 'Chloé'];
        
        $genre = $request->query->get('genre');

        if ($genre === 'garcon') {
            $liste = $garcons;
        } elseif ($genre === 'fille') {
            $liste = $filles;
        } else {
            $liste = array_merge($garcons, $filles);
        }

        $prenomChoisi = $liste[array_rand($liste)];

        return new JsonResponse([
            'prenom' => $prenomChoisi,
            'genre' => $genre ?? 'mixte'
        ]);
    }

    #[Route('/api/favoris/ajouter', name: 'api_favoris_add', methods: ['POST'])]
public function ajouterFavori(Request $request): JsonResponse
{
    // On commente la vérification réelle pour le moment
    // $user = $this->getUser();
    // if (!$user) { ... }

    $data = json_decode($request->getContent(), true);
    $prenom = $data['prenom'] ?? null;

    if (!$prenom) {
        return new JsonResponse(['error' => 'Prénom manquant'], 400);
    }

    return new JsonResponse([
        'message' => "Le prénom $prenom a été ajouté aux favoris !",
        'status' => 'success'
    ]);
}
#[Route('/api/favoris', name: 'api_favoris_list', methods: ['GET'])]
public function listeFavoris(): JsonResponse
{
    // Plus tard, ici on fera : return $this->json($user->getFavoris());
    $favorisSimules = [
        ['id' => 1, 'prenom' => 'Lovson'],
        ['id' => 2, 'prenom' => 'Victor'],
        ['id' => 3, 'prenom' => 'Kamel']
    ];

    return new JsonResponse($favorisSimules);
}
}